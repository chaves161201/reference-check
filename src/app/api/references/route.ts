import { NextRequest, NextResponse } from "next/server";
import type {
  ReferenceSearchRequest,
  ReferenceSearchResponse,
  CompanyGroupV2,
} from "@/lib/types";
import type { RecommendedReference } from "@/lib/recommendation/recommendation-types";
import { validateLinkedInUrl } from "@/lib/validation";
import { runPipelineV2 } from "@/lib/pipeline-v2";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "@/lib/discovery";
import type { ExperienceEntry } from "@/lib/linkedin-types";
import { fetchProfile, searchByCompany, HdwError } from "@/lib/hdw-client";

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

function filterByReferenceType(
  refs: RecommendedReference[],
  referenceType: string,
): RecommendedReference[] {
  if (referenceType === "ex-leaders") {
    return refs.filter(
      (r) =>
        r.relationshipType === "direct_manager" ||
        r.relationshipType === "indirect_manager" ||
        r.relationshipType === "founder_executive",
    );
  }
  if (referenceType === "peers") {
    return refs.filter(
      (r) =>
        r.relationshipType === "same_team_peer" ||
        r.relationshipType === "other_area_peer",
    );
  }
  return refs;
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
        message: "Muitas requisicoes. Tente novamente em 1 minuto.",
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
        message: "Requisicao invalida.",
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
        message: "Tipo de referencia invalido.",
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
            "Nenhuma empresa anterior encontrada no perfil. Necessario pelo menos uma experiencia encerrada com URN.",
        } satisfies ReferenceSearchResponse,
        { status: 422 },
      );
    }

    const companyGroups: CompanyGroupV2[] = [];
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

      const result = runPipelineV2(candidate, references, company.urn);

      totalExcluded += result.recommendation.excluded.length;
      totalFilteredByOverlap += result.recommendation.filteredByOverlap.length;

      const recommended = filterByReferenceType(result.recommendation.groups.recommended, body.referenceType);
      const possible = filterByReferenceType(result.recommendation.groups.possible, body.referenceType);
      const other = filterByReferenceType(result.recommendation.groups.other, body.referenceType);

      if (recommended.length > 0 || possible.length > 0 || other.length > 0) {
        companyGroups.push({
          companyName: company.name,
          companyUrn: company.urn,
          candidateRole: company.candidateRole,
          candidatePeriod: company.candidatePeriod,
          recommended,
          possible,
          other,
        });
      }
    }

    const seenIds = new Set<string>();
    for (const group of companyGroups) {
      const dedup = (refs: RecommendedReference[]) =>
        refs.filter((r) => {
          if (seenIds.has(r.id)) return false;
          seenIds.add(r.id);
          return true;
        });
      group.recommended = dedup(group.recommended);
      group.possible = dedup(group.possible);
      group.other = dedup(group.other);
    }

    const filtered = companyGroups.filter(
      (g) => g.recommended.length > 0 || g.possible.length > 0 || g.other.length > 0,
    );

    filtered.sort((a, b) => {
      const aMax = Math.max(
        ...a.recommended.map((r) => r._internal.sortKey),
        ...a.possible.map((r) => r._internal.sortKey),
        0,
      );
      const bMax = Math.max(
        ...b.recommended.map((r) => r._internal.sortKey),
        ...b.possible.map((r) => r._internal.sortKey),
        0,
      );
      return bMax - aMax;
    });

    const totalRefs = filtered.reduce(
      (sum, g) => sum + g.recommended.length + g.possible.length + g.other.length,
      0,
    );

    return NextResponse.json({
      success: true,
      message: `${totalRefs} referencia(s) encontrada(s) em ${previousCompanies.length} empresa(s).`,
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
