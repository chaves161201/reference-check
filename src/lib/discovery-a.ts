import type {
  CandidateInvestigation,
  DiscoveryAResult,
  SocialSignal,
  SocialSignalSource,
  MentionedPerson,
  PreviousCompany,
} from "./v3-types";
import type { CompanyIdentifier } from "./linkedin-types";
import { fetchPostComments, fetchEndorsers, type HdwComment } from "./hdw-client";

const STRONG_COMMENT_PATTERNS = [
  /trabalh(ar|ei|amos|ou) (com|junto)/i,
  /aprendi (muito|bastante|demais)/i,
  /meu (líder|gestor|chefe|mentor)/i,
  /minha (líder|gestora|chefe|mentora)/i,
  /equipe|time|squad/i,
  /parcei?r[oa]/i,
  /lado a lado/i,
  /grande profissional/i,
  /referência profissional/i,
  /contar com (você|vc)/i,
  /orgulho de/i,
  /working with/i,
  /great (to work|working|colleague|partner)/i,
  /learned (a lot|so much)/i,
  /privilege to work/i,
];

function classifyCommentStrength(text: string, hasCompanyMatch: boolean): "strong" | "medium" | "weak" {
  if (!text && !hasCompanyMatch) return "weak";
  if (STRONG_COMMENT_PATTERNS.some(p => p.test(text))) return "strong";
  if (hasCompanyMatch) return "medium";
  if (text.length > 80) return "medium";
  return "weak";
}

function matchHeadlineToCompany(
  headline: string | null,
  companies: PreviousCompany[],
  currentCompany: CompanyIdentifier | null,
): CompanyIdentifier | null {
  if (!headline) return null;
  const lower = headline.toLowerCase();

  const allCompanies: CompanyIdentifier[] = [
    ...(currentCompany ? [currentCompany] : []),
    ...companies.map(c => ({ urn: c.urn, name: c.name, alias: c.alias })),
  ];

  for (const company of allCompanies) {
    const name = company.name?.toLowerCase();
    if (name && name.length >= 3 && lower.includes(name)) {
      return company;
    }
    if (company.alias) {
      const alias = company.alias.toLowerCase();
      if (alias.length >= 3 && lower.includes(alias)) {
        return company;
      }
    }
  }
  return null;
}

function mentionToSignal(
  person: MentionedPerson,
  postText: string,
  source: SocialSignalSource,
  postUrl?: string,
): SocialSignal {
  return {
    personUrn: person.urn,
    personName: person.name,
    personHeadline: person.headline,
    personUrl: person.url,
    source,
    strength: "strong",
    text: postText.length > 200 ? postText.slice(0, 200) + "..." : postText,
    companyContext: null,
    postUrl: postUrl || undefined,
  };
}

function commentToSignal(
  comment: HdwComment,
  source: SocialSignalSource,
  companies: PreviousCompany[],
  currentCompany: CompanyIdentifier | null,
  postUrl?: string,
): SocialSignal {
  const urn = comment.author.urn
    ? `${comment.author.urn.type}:${comment.author.urn.value}`
    : "";

  const companyMatch = matchHeadlineToCompany(comment.author.headline, companies, currentCompany);
  const hasCompanyMatch = companyMatch !== null;

  return {
    personUrn: urn,
    personName: comment.author.name || "",
    personHeadline: comment.author.headline || null,
    personUrl: comment.author.url || null,
    source,
    strength: classifyCommentStrength(comment.text, hasCompanyMatch),
    text: comment.text?.length > 200 ? comment.text.slice(0, 200) + "..." : comment.text,
    companyContext: companyMatch,
    postUrl: postUrl || undefined,
  };
}

export async function runDiscoveryA(
  investigation: CandidateInvestigation,
): Promise<DiscoveryAResult> {
  const signals: SocialSignal[] = [];
  const uniquePersonUrns = new Set<string>();
  let queryCredits = 0;

  const candidateUrn = investigation.profile.urn;

  // 1. Extract mentions from posts (free: data already in investigation)
  for (const post of investigation.posts) {
    for (const person of post.mentionedPersons) {
      if (!person.urn || person.urn === candidateUrn) continue;

      const signal = mentionToSignal(person, post.text, "post_mention", post.url);
      signals.push(signal);
      uniquePersonUrns.add(person.urn);
    }
  }

  const companies = investigation.previousCompanies;
  const currentCompany = investigation.currentCompany;

  // 2. Fetch comments on farewell post (ALL comments are signals, no weak filter)
  if (investigation.farewellPost) {
    try {
      const comments = await fetchPostComments(investigation.farewellPost.urn);
      queryCredits++;
      const farewellUrl = investigation.farewellPost.url || undefined;

      for (const comment of comments) {
        const signal = commentToSignal(comment, "farewell_comment", companies, currentCompany, farewellUrl);
        if (!signal.personUrn || signal.personUrn === candidateUrn) continue;
        signals.push(signal);
        uniquePersonUrns.add(signal.personUrn);
      }
    } catch {
      // Non-fatal
    }
  }

  // 3. Fetch comments on posts with mentions (up to 2 additional posts)
  const postsWithMentions = investigation.posts
    .filter(p => p.mentionedPersons.length > 0 && p.urn !== investigation.farewellPost?.urn)
    .slice(0, 2);

  for (const post of postsWithMentions) {
    try {
      const comments = await fetchPostComments(post.urn);
      queryCredits++;
      const pUrl = post.url || undefined;

      for (const comment of comments) {
        const signal = commentToSignal(comment, "post_comment", companies, currentCompany, pUrl);
        if (!signal.personUrn || signal.personUrn === candidateUrn) continue;
        signals.push(signal);
        uniquePersonUrns.add(signal.personUrn);
      }
    } catch {
      // Non-fatal
    }
  }

  // 4. Endorsers
  try {
    const endorsers = await fetchEndorsers(
      investigation.profile.url || investigation.profile.urn,
    );
    queryCredits++;

    for (const endorser of endorsers) {
      const urn = endorser.urn ? `${endorser.urn.type}:${endorser.urn.value}` : "";
      if (!urn || urn === candidateUrn) continue;

      signals.push({
        personUrn: urn,
        personName: endorser.name || "",
        personHeadline: endorser.headline || null,
        personUrl: endorser.url || null,
        source: "endorser",
        strength: "weak",
        text: null,
        companyContext: null,
      });
      uniquePersonUrns.add(urn);
    }
  } catch {
    // Endorsers often return empty
  }

  return { signals, uniquePersonUrns, queryCredits };
}
