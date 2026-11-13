import { NextRequest, NextResponse } from "next/server";
import type {
  ReferenceSearchRequest,
  ReferenceSearchResponseV3,
  V3Reference,
} from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { runPipelineV3 } from "@/lib/orchestrator";
import { HdwError } from "@/lib/hdw-client";
import type { EvaluatedReference, DiscoveredPerson } from "@/lib/v3-types";

function collectDiscoveryLinks(person: DiscoveredPerson): string[] {
  const urls = new Set<string>();
  for (const signal of person.socialSignals) {
    if (signal.postUrl) urls.add(signal.postUrl);
  }
  return Array.from(urls);
}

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

function toV3Reference(evaluated: EvaluatedReference, previousCompanyUrns: Set<string>): V3Reference {
  let companyName: string | null = null;
  let companyUrn: string | null = null;

  for (const org of evaluated.person.orgContext) {
    if (previousCompanyUrns.has(org.company.urn)) {
      companyName = org.company.name;
      companyUrn = org.company.urn;
      break;
    }
  }

  if (!companyName) {
    for (const signal of evaluated.person.socialSignals) {
      if (signal.companyContext && previousCompanyUrns.has(signal.companyContext.urn)) {
        companyName = signal.companyContext.name;
        companyUrn = signal.companyContext.urn;
        break;
      }
    }
  }

  if (!companyName) {
    for (const signal of evaluated.person.socialSignals) {
      if (signal.companyContext) {
        companyName = signal.companyContext.name;
        companyUrn = signal.companyContext.urn;
        break;
      }
    }
  }

  return {
    id: evaluated.person.urn,
    name: evaluated.person.name,
    url: evaluated.person.url,
    headline: evaluated.person.headline,
    group: evaluated.evaluation.group,
    discoveryTier: evaluated.person.socialSignals.length > 0 ? "interaction" : "org",
    companyName,
    companyUrn,
    dimensions: evaluated.evaluation.dimensions,
    convergence: evaluated.evaluation.convergenceBoost,
    crossValidated: evaluated.person.crossValidated,
    discoveryPaths: evaluated.person.sources.map(s => ({
      stage: s.stage,
      source: s.source,
      strength: s.strength,
    })),
    discoveryLinks: collectDiscoveryLinks(evaluated.person),
    justification: evaluated.evaluation.justification,
    sortKey: evaluated.evaluation.sortKey,
  };
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { success: false, message: "Muitas requisições. Tente novamente em 1 minuto." } satisfies ReferenceSearchResponseV3,
      { status: 429 },
    );
  }

  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requisição inválida." } satisfies ReferenceSearchResponseV3,
      { status: 400 },
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      { success: false, message: validation.error! } satisfies ReferenceSearchResponseV3,
      { status: 422 },
    );
  }

  try {
    const result = await runPipelineV3(body.linkedinUrl);

    const previousCompanyUrns = new Set(result.meta.previousCompanies.map(c => c.urn));
    const recommended = result.eligible.filter(e => e.evaluation.group === "recommended").map(e => toV3Reference(e, previousCompanyUrns));
    const possible = result.eligible.filter(e => e.evaluation.group === "possible").map(e => toV3Reference(e, previousCompanyUrns));
    const other = result.eligible.filter(e => e.evaluation.group === "other").map(e => toV3Reference(e, previousCompanyUrns));

    const totalRefs = recommended.length + possible.length + other.length;

    return NextResponse.json({
      success: true,
      message: `${totalRefs} referência(s) encontrada(s) em ${result.meta.companiesSearched.length} empresa(s).`,
      data: { recommended, possible, other },
      excluded: result.excluded.map(e => ({
        name: e.name,
        reason: e.securityExclusionReason || "unknown",
      })),
      pendingVerification: result.pendingVerification.map(p => ({
        name: p.name,
        headline: p.headline,
      })),
      meta: {
        candidateName: result.meta.candidateName,
        currentCompany: result.meta.currentCompany,
        companiesSearched: result.meta.companiesSearched,
        previousCompanies: result.meta.previousCompanies.map(c => ({
          name: c.name,
          urn: c.urn,
          candidatePeriod: c.candidatePeriod,
          candidateRoles: c.candidateRoles,
        })),
        totalCredits: result.meta.totalCredits,
        stageCredits: result.meta.stageCredits,
        volumetry: result.meta.volumetry,
        alumniSearchTriggered: result.meta.alumniSearchTriggered,
        stats: result.meta.stats,
        timingMs: result.meta.timing.totalMs,
      },
    } satisfies ReferenceSearchResponseV3);
  } catch (error) {
    if (error instanceof HdwError) {
      const status = error.status >= 400 && error.status < 600 ? error.status : 502;
      return NextResponse.json(
        { success: false, message: `Erro na API de dados: ${error.message}` } satisfies ReferenceSearchResponseV3,
        { status },
      );
    }

    const message = error instanceof Error ? error.message : "Erro interno ao processar a busca.";
    return NextResponse.json(
      { success: false, message } satisfies ReferenceSearchResponseV3,
      { status: 500 },
    );
  }
}
