import { NextRequest, NextResponse } from "next/server";
import type {
  ReferenceSearchRequest,
  ReferenceSearchResponse,
  ReferenceResult,
  CompanyGroup,
} from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { runPipeline, type ScoredReference } from "@/lib/pipeline";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "@/lib/discovery";
import { fetchProfile, searchByCompany, HdwError } from "@/lib/hdw-client";
import type {
  ExperienceEntry,
  ReferenceCandidate,
} from "@/lib/linkedin-types";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = Number(process.env.RATE_LIMIT) || 5;
export const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count++;
  return bucket.count > RATE_MAX_REQUESTS;
}

interface PreviousCompany {
  urn: string;
  name: string;
  candidateRole: string;
  candidatePeriod: string;
}

const RELATIONSHIP_LABELS: Record<string, string> = {
  direct_manager: "Gestor direto",
  indirect_manager: "Gestor indireto",
  subordinate: "Subordinado",
  same_team_peer: "Par da mesma equipe",
  other_area_peer: "Colega de outra área",
  founder_executive: "Founder/Executivo",
  non_operational: "Vínculo não operacional",
  no_overlap: "Sem sobreposição",
  insufficient_data: "Dados insuficientes",
};

function extractAllPreviousCompanies(
  experience: ExperienceEntry[],
  currentCompanyUrn: string | null,
): PreviousCompany[] {
  const seen = new Set<string>();
  const companies: PreviousCompany[] = [];

  for (const e of experience) {
    if (e.endDate === null) continue;
    if (!e.company.urn || e.company.urn === currentCompanyUrn) continue;
    if (seen.has(e.company.urn)) continue;
    seen.add(e.company.urn);

    const rolesAtCompany = experience.filter(
      (x) => x.company.urn === e.company.urn,
    );
    const earliest = rolesAtCompany
      .map((x) => x.startDate)
      .filter(Boolean)
      .sort()[0];
    const latest = rolesAtCompany
      .map((x) => x.endDate)
      .filter(Boolean)
      .sort()
      .reverse()[0];

    companies.push({
      urn: e.company.urn,
      name: e.company.name,
      candidateRole: rolesAtCompany[0]?.position ?? "",
      candidatePeriod:
        earliest && latest ? `${earliest} a ${latest}` : "",
    });
  }

  return companies;
}

function scoredToResult(
  sr: ScoredReference,
  sourceCompany?: string,
): ReferenceResult {
  return {
    id: sr.candidate.urn || sr.candidate.url,
    name: sr.candidate.name,
    role: sr.relationship.referenceRole || "",
    company: sr.relationship.sharedCompany || "",
    sourceCompany,
    relationship: sr.relationship.type,
    relationshipLabel:
      RELATIONSHIP_LABELS[sr.relationship.type] ?? sr.relationship.type,
    period:
      sr.relationship.overlapMonths > 0
        ? `${sr.relationship.overlapMonths} meses de sobreposição`
        : "",
    linkedinUrl: sr.candidate.url || undefined,
    score: sr.score,
    scoreDimensions: sr.scoreBreakdown.dimensions,
    evidenceTier: sr.evidence.tier,
    densityModifier: sr.scoreBreakdown.densityModifier,
    floorApplied: sr.scoreBreakdown.floorApplied,
    confidence: sr.confidence.score,
    confidenceLevel: sr.confidence.level,
    confidenceFactors: sr.confidence.factors,
    overlapMonths: sr.relationship.overlapMonths,
    seniorityLevel: sr.relationship.seniorityLevel,
    roleCompatibility: sr.relationship.roleCompatibility,
    reasoning: sr.relationship.reasoning,
  };
}

function deduplicateReferences(
  refs: ReferenceCandidate[],
): ReferenceCandidate[] {
  const seen = new Set<string>();
  return refs.filter((r) => {
    const key = r.urn || r.url;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        message: "Muitas requisições. Tente novamente em 1 minuto.",
      } satisfies ReferenceSearchResponse,
      { status: 429 },
    );
  }

  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Requisição inválida.",
      } satisfies ReferenceSearchResponse,
      { status: 400 },
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        message: validation.error!,
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  const validTypes = ["ex-leaders", "peers", "all"];
  if (!validTypes.includes(body.referenceType)) {
    return NextResponse.json(
      {
        success: false,
        message: "Tipo de referência inválido.",
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  try {
    const hdwProfile = await fetchProfile(body.linkedinUrl);
    const candidate = hdwProfileToCandidateProfile(hdwProfile);

    const previousCompanies = extractAllPreviousCompanies(
      candidate.experience,
      candidate.currentCompany?.urn ?? null,
    );

    if (previousCompanies.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Nenhuma empresa anterior encontrada no perfil. Necessário pelo menos uma experiência encerrada com URN.",
        } satisfies ReferenceSearchResponse,
        { status: 422 },
      );
    }

    const companyGroups: CompanyGroup[] = [];
    let totalFound = 0;
    let totalExcluded = 0;
    let totalFilteredByOverlap = 0;
    const companyNames: string[] = [];
    let creditsUsed = 1;

    for (const company of previousCompanies) {
      const companyIdNumeric = company.urn.replace("company:", "");
      const hdwResults = await searchByCompany(companyIdNumeric);
      creditsUsed += 1;
      totalFound += hdwResults.length;
      companyNames.push(company.name);

      const references = hdwResults.map(apiResponseToReferenceCandidate);

      const pipelineResult = runPipeline(
        candidate,
        references,
        company.urn,
      );

      totalExcluded += pipelineResult.excluded.length;
      totalFilteredByOverlap += pipelineResult.filteredByOverlap.length;

      let scored = pipelineResult.scored;
      if (body.referenceType === "ex-leaders") {
        scored = scored.filter(
          (s) =>
            s.relationship.type === "direct_manager" ||
            s.relationship.type === "indirect_manager" ||
            s.relationship.type === "founder_executive",
        );
      } else if (body.referenceType === "peers") {
        scored = scored.filter(
          (s) =>
            s.relationship.type === "same_team_peer" ||
            s.relationship.type === "other_area_peer",
        );
      }

      const results = scored.map((sr) => scoredToResult(sr, company.name));

      if (results.length > 0) {
        results.sort((a, b) => b.score - a.score);
        companyGroups.push({
          companyName: company.name,
          companyUrn: company.urn,
          candidateRole: company.candidateRole,
          candidatePeriod: company.candidatePeriod,
          references: results,
        });
      }
    }

    const seenIds = new Set<string>();
    for (const group of companyGroups) {
      group.references = group.references.filter((r) => {
        if (seenIds.has(r.id)) return false;
        seenIds.add(r.id);
        return true;
      });
    }
    const filtered = companyGroups.filter((g) => g.references.length > 0);

    filtered.sort((a, b) => {
      const aMax = Math.max(...a.references.map((r) => r.score));
      const bMax = Math.max(...b.references.map((r) => r.score));
      return bMax - aMax;
    });

    const totalRefs = filtered.reduce(
      (sum, g) => sum + g.references.length,
      0,
    );

    return NextResponse.json({
      success: true,
      message: `${totalRefs} referência(s) encontrada(s) em ${previousCompanies.length} empresa(s).`,
      data: filtered,
      meta: {
        candidateName: candidate.name,
        targetCompanies: companyNames,
        totalFound,
        excluded: totalExcluded,
        filteredByOverlap: totalFilteredByOverlap,
        companiesSearched: previousCompanies.length,
        creditsUsed,
      },
    } satisfies ReferenceSearchResponse);
  } catch (error) {
    if (error instanceof HdwError) {
      const status =
        error.status >= 400 && error.status < 600 ? error.status : 502;
      return NextResponse.json(
        {
          success: false,
          message: `Erro na API de dados: ${error.message}`,
        } satisfies ReferenceSearchResponse,
        { status },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Erro interno ao processar a busca.",
      } satisfies ReferenceSearchResponse,
      { status: 500 },
    );
  }
}
