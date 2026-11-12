import type {
  CandidateInvestigation,
  DiscoveryAResult,
  SocialSignal,
  SocialSignalSource,
  MentionedPerson,
} from "./v3-types";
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

const WEAK_COMMENT_PATTERNS = [
  /sucesso/i,
  /parabéns/i,
  /boa sorte/i,
  /felicidades/i,
  /congratulations/i,
  /good luck/i,
  /arrasou/i,
  /merece/i,
];

function classifyCommentStrength(text: string): "strong" | "medium" | "weak" {
  if (!text) return "weak";
  if (STRONG_COMMENT_PATTERNS.some(p => p.test(text))) return "strong";
  if (text.length > 80 && !WEAK_COMMENT_PATTERNS.some(p => p.test(text))) return "medium";
  if (WEAK_COMMENT_PATTERNS.some(p => p.test(text))) return "weak";
  return "medium";
}

function mentionToSignal(
  person: MentionedPerson,
  postText: string,
  source: SocialSignalSource,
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
  };
}

function commentToSignal(
  comment: HdwComment,
  source: SocialSignalSource,
): SocialSignal {
  const urn = comment.author.urn
    ? `${comment.author.urn.type}:${comment.author.urn.value}`
    : "";

  return {
    personUrn: urn,
    personName: comment.author.name || "",
    personHeadline: comment.author.headline || null,
    personUrl: comment.author.url || null,
    source,
    strength: classifyCommentStrength(comment.text),
    text: comment.text?.length > 200 ? comment.text.slice(0, 200) + "..." : comment.text,
    companyContext: null,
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

      const isFarewell = investigation.farewellPost?.urn === post.urn;
      const source: SocialSignalSource = isFarewell ? "post_mention" : "post_mention";
      const signal = mentionToSignal(person, post.text, source);
      signals.push(signal);
      uniquePersonUrns.add(person.urn);
    }
  }

  // 2. Fetch comments on farewell post
  if (investigation.farewellPost) {
    try {
      const comments = await fetchPostComments(investigation.farewellPost.urn);
      queryCredits++;

      for (const comment of comments) {
        const signal = commentToSignal(comment, "farewell_comment");
        if (!signal.personUrn || signal.personUrn === candidateUrn) continue;
        if (signal.strength === "weak") continue;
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

      for (const comment of comments) {
        const signal = commentToSignal(comment, "post_comment");
        if (!signal.personUrn || signal.personUrn === candidateUrn) continue;
        if (signal.strength === "weak") continue;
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
