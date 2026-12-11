import type {
  CandidateInvestigation,
  CandidatePost,
  MentionedPerson,
  PreviousCompany,
} from "./v3-types";
import type { CandidateProfile, ExperienceEntry, CompanyIdentifier } from "./linkedin-types";
import { fetchProfileFull, fetchUserPosts, normalizePostUrn, type HdwPost } from "./hdw-client";
import { hdwProfileToCandidateProfile } from "./discovery";
import { detectArea } from "./functional-matrix";

const MONTH_NAMES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatPeriodDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const monthIdx = parseInt(month, 10) - 1;
  if (isNaN(monthIdx) || monthIdx < 0 || monthIdx > 11) return dateStr;
  return `${MONTH_NAMES[monthIdx]}/${year}`;
}

const FAREWELL_KEYWORDS = [
  "novo desafio", "nova jornada", "novo capítulo", "me despedir",
  "encerro", "deixo", "gratidão", "saio", "agradecer",
  "último dia", "new chapter", "new challenge", "moving on",
  "leaving", "farewell", "goodbye", "até logo", "me despeço",
];

const MIN_FAREWELL_COMMENTS = 10;

const AREA_TO_HDW_FUNCTION: Record<string, string[]> = {
  sales: ["sales"],
  marketing: ["marketing"],
  cs: ["sales"],
  product: ["product"],
  engineering: ["engineering"],
  data: ["engineering"],
  design: ["design"],
  operations: ["ops"],
  finance: ["finance"],
  hr: ["hr"],
  legal: ["legal"],
  supply_chain: ["ops"],
  analytics: ["engineering"],
  research: ["engineering"],
  corporate_dev: ["finance"],
  security: ["engineering"],
  real_estate: ["ops"],
};

export function isFarewellPost(text: string, commentCount: number): boolean {
  const lower = text.toLowerCase();
  const hasKeyword = FAREWELL_KEYWORDS.some(kw => lower.includes(kw));
  return hasKeyword && commentCount >= MIN_FAREWELL_COMMENTS;
}

function mapHdwPost(post: HdwPost): CandidatePost {
  const mentionedPersons: MentionedPerson[] = (post.mentioned || []).map(m => ({
    urn: m.urn ? `${m.urn.type}:${m.urn.value}` : "",
    name: m.name || "",
    headline: m.headline || null,
    url: m.url || null,
  }));

  return {
    urn: normalizePostUrn(post.urn) || "",
    text: post.text || "",
    createdAt: post.created_at || "",
    url: post.url || "",
    mentionedPersons,
    commentCount: post.comment_count || 0,
    reactionCount: post.reaction_count || 0,
  };
}

export function extractAllPreviousCompanies(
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

    const rolesAtCompany = experience.filter(x => x.company.urn === e.company.urn);
    const earliest = rolesAtCompany.map(x => x.startDate).filter(Boolean).sort()[0];
    const latest = rolesAtCompany.map(x => x.endDate).filter(Boolean).sort().reverse()[0];

    let totalMonths = 0;
    if (earliest && latest) {
      const start = new Date(earliest);
      const end = new Date(latest);
      totalMonths = Math.max(0, (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()));
    }

    companies.push({
      urn: e.company.urn,
      name: e.company.name,
      alias: e.company.alias,
      candidateRoles: rolesAtCompany.map(r => r.position).filter(Boolean),
      candidatePeriod: earliest && latest ? `${formatPeriodDate(earliest)} a ${formatPeriodDate(latest)}` : "",
      candidateStartDate: earliest || null,
      candidateEndDate: latest || null,
      totalMonths,
    });
  }

  companies.sort((a, b) => b.totalMonths - a.totalMonths);
  return companies;
}

export function mapAreaToHdwFunction(area: string | null): string[] {
  if (!area) return [];
  return AREA_TO_HDW_FUNCTION[area] || [];
}

export function inferCurrentCompanyFromFarewell(
  farewellPost: CandidatePost,
  previousCompanyUrns: Set<string>,
): CompanyIdentifier | null {
  const mentionedCompanies = farewellPost.mentionedPersons
    .filter(m => m.urn.startsWith("company:"))
    .filter(m => !previousCompanyUrns.has(m.urn));

  if (mentionedCompanies.length === 1) {
    return {
      urn: mentionedCompanies[0].urn,
      name: mentionedCompanies[0].name,
    };
  }

  return null;
}

export async function investigateCandidate(
  linkedinUrl: string,
): Promise<{ investigation: CandidateInvestigation; credits: number }> {
  let credits = 0;

  const hdwProfile = await fetchProfileFull(linkedinUrl);
  credits++;

  const profile = hdwProfileToCandidateProfile(hdwProfile);
  let currentCompany = profile.currentCompany;
  let currentCompanySource: "experience" | "farewell_inference" | undefined = currentCompany ? "experience" : undefined;

  const previousCompanies = extractAllPreviousCompanies(
    profile.experience,
    currentCompany?.urn ?? null,
  );

  const mostRecentRole = profile.experience[0]?.position ?? "";
  const functionalArea = detectArea(mostRecentRole);
  const hdwFunctions = mapAreaToHdwFunction(functionalArea);

  let posts: CandidatePost[] = [];
  let farewellPost: CandidatePost | null = null;

  try {
    const profileUrn = hdwProfile.urn?.value;
    if (!profileUrn) throw new Error("No URN available for posts fetch");
    const hdwPosts = await fetchUserPosts(profileUrn);
    credits++;

    posts = hdwPosts.map(mapHdwPost);
    farewellPost = posts.find(p => isFarewellPost(p.text, p.commentCount)) ?? null;
  } catch {
    // Posts fetch can fail silently; Discovery B will still work
  }

  if (!currentCompany && farewellPost) {
    const previousUrns = new Set(previousCompanies.map(c => c.urn));
    const inferred = inferCurrentCompanyFromFarewell(farewellPost, previousUrns);
    if (inferred) {
      currentCompany = inferred;
      currentCompanySource = "farewell_inference";
    }
  }

  return {
    investigation: {
      profile,
      currentCompany,
      currentCompanySource,
      previousCompanies,
      functionalArea,
      hdwFunctions,
      posts,
      farewellPost,
    },
    credits,
  };
}
