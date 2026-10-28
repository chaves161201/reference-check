import { describe, it, expect } from "vitest";
import { DefaultCandidateValidator, getInteractionStrength } from "../candidate-validator";
import { parseDateInfo } from "../date-utils";
import type {
  CandidateProfile,
  CompanyContext,
  InteractionEvidence,
} from "../types";

function makeProfile(
  overrides: Partial<CandidateProfile> & { id: string; name: string }
): CandidateProfile {
  return {
    headline: "",
    url: "",
    experiences: [],
    ...overrides,
  };
}

function makeCompanyCtx(
  name: string,
  start: string,
  end?: string,
  size: "small" | "medium" | "large" | "unknown" = "medium"
): CompanyContext {
  return {
    company: { id: name.toLowerCase(), name, size },
    experience: {
      company: name,
      position: "Test",
      startDate: parseDateInfo(start),
      endDate: parseDateInfo(end),
      isCurrent: !end,
    },
    overlapRelevance: "high",
  };
}

describe("getInteractionStrength", () => {
  it("classifies comment and mention as strong", () => {
    expect(getInteractionStrength("comment")).toBe("strong");
    expect(getInteractionStrength("mention")).toBe("strong");
  });

  it("classifies endorsement as moderate", () => {
    expect(getInteractionStrength("endorsement")).toBe("moderate");
  });

  it("classifies reaction as weak", () => {
    expect(getInteractionStrength("reaction")).toBe("weak");
  });

  it("classifies post-interaction as weak", () => {
    expect(getInteractionStrength("post-interaction")).toBe("weak");
  });
});

describe("DefaultCandidateValidator", () => {
  // --------------------------------------------------------------------------
  // SCORING FORMULA TESTS
  // --------------------------------------------------------------------------
  describe("Scoring formula", () => {
    it("calculates total = identity*1 + professional*1.5 + relationship*3", () => {
      const clueNames = new Set(["boss person"]);
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c1", targetId: "t1", targetName: "Boss", context: "endorsed" },
        { type: "comment", sourceId: "c1", targetId: "t1", targetName: "Boss", context: "commented" },
      ];
      const validator = new DefaultCandidateValidator(interactions, clueNames);

      const candidate = makeProfile({
        id: "c1",
        name: "Boss Person",
        headline: "Engineering Manager at Acme",
        url: "https://linkedin.com/in/boss",
        experiences: [{
          company: "Acme", position: "Manager",
          startDate: parseDateInfo("January 2019"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2023");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.scores.identity).toBe(3);
      expect(result.scores.professional).toBe(3);
      expect(result.scores.relationship).toBe(5);
      expect(result.scores.total).toBe(3 * 1 + 3 * 1.5 + 5 * 3);
      expect(result.scores.total).toBe(22.5);
    });

    it("caps maximum total at 22.5", () => {
      const clueNames = new Set(["max person"]);
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "m1", targetId: "t1", targetName: "Max", context: "endorsed" },
        { type: "comment", sourceId: "m1", targetId: "t1", targetName: "Max", context: "commented" },
        { type: "mention", sourceId: "m1", targetId: "t1", targetName: "Max", context: "mentioned" },
      ];
      const validator = new DefaultCandidateValidator(interactions, clueNames);

      const candidate = makeProfile({
        id: "m1",
        name: "Max Person",
        headline: "VP at Acme",
        url: "https://linkedin.com/in/max",
        experiences: [{
          company: "Acme", position: "VP",
          startDate: parseDateInfo("January 2018"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2020");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.scores.total).toBeLessThanOrEqual(22.5);
    });

    it("relationship=0 keeps total <= 7.5 (prevents high ranking without evidence)", () => {
      const validator = new DefaultCandidateValidator();
      const candidate = makeProfile({
        id: "c1",
        name: "No Relationship",
        headline: "CTO at Acme",
        url: "https://linkedin.com/in/cto",
        experiences: [{
          company: "Acme", position: "CTO",
          startDate: parseDateInfo("January 2018"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2020");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.scores.relationship).toBe(0);
      expect(result.scores.total).toBeLessThanOrEqual(7.5);
    });

    it("professional score does NOT include leadership title", () => {
      const validator = new DefaultCandidateValidator();
      const leader = makeProfile({
        id: "l1",
        name: "Leader",
        headline: "VP Engineering at Acme",
        url: "https://linkedin.com/in/leader",
        experiences: [{
          company: "Acme", position: "VP",
          startDate: parseDateInfo("January 2018"),
          isCurrent: true,
        }],
      });
      const nonLeader = makeProfile({
        id: "n1",
        name: "NonLeader",
        headline: "Software Engineer at Acme",
        url: "https://linkedin.com/in/nonleader",
        experiences: [{
          company: "Acme", position: "Engineer",
          startDate: parseDateInfo("January 2018"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2020");
      const target = makeProfile({ id: "t1", name: "Target" });

      const leaderResult = validator.validate(leader, target, company);
      const nonLeaderResult = validator.validate(nonLeader, target, company);

      expect(leaderResult.scores.professional).toBe(nonLeaderResult.scores.professional);
    });

    it("professional +1 for overlap >= 12 months (substantial co-presence)", () => {
      const validator = new DefaultCandidateValidator();
      const shortOverlap = makeProfile({
        id: "s1",
        name: "Short",
        headline: "Eng at Acme",
        url: "https://linkedin.com/in/short",
        experiences: [{
          company: "Acme", position: "Eng",
          startDate: parseDateInfo("January 2022"),
          endDate: parseDateInfo("June 2022"),
          isCurrent: false,
        }],
      });
      const longOverlap = makeProfile({
        id: "l1",
        name: "Long",
        headline: "Eng at Acme",
        url: "https://linkedin.com/in/long",
        experiences: [{
          company: "Acme", position: "Eng",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021", "December 2022");
      const target = makeProfile({ id: "t1", name: "Target" });

      const shortResult = validator.validate(shortOverlap, target, company);
      const longResult = validator.validate(longOverlap, target, company);

      expect(shortResult.scores.professional).toBe(2);
      expect(longResult.scores.professional).toBe(3);
    });
  });

  // --------------------------------------------------------------------------
  // CLASSIFICATION RULES TESTS
  // --------------------------------------------------------------------------
  describe("Classification rules", () => {
    it("confirmed-leader requires: explicit clue + leadership title + overlap >= 3m", () => {
      const clueNames = new Set(["boss person"]);
      const validator = new DefaultCandidateValidator([], clueNames);

      const candidate = makeProfile({
        id: "c4",
        name: "Boss Person",
        headline: "VP Engineering at Acme",
        url: "https://linkedin.com/in/boss",
        experiences: [{
          company: "Acme", position: "VP Engineering",
          startDate: parseDateInfo("January 2019"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("confirmed-leader");
    });

    it("confirmed-leader fails without clue even with title + overlap", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c2",
        name: "Director Person",
        headline: "Engineering Director at Acme",
        url: "https://linkedin.com/in/director",
        experiences: [{
          company: "Acme", position: "Engineering Director",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2023");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).not.toBe("confirmed-leader");
      const inferredEvidence = result.evidences.find(
        (e) => e.category === "inferred" && e.fact.includes("liderança")
      );
      expect(inferredEvidence).toBeDefined();
    });

    it("likely-leader: leadership title + overlap + strong interaction (comment)", () => {
      const interactions: InteractionEvidence[] = [
        { type: "comment", sourceId: "c3", targetId: "t1", targetName: "Manager", context: "commented on post" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c3",
        name: "Manager Person",
        headline: "Engineering Manager at Acme",
        url: "https://linkedin.com/in/manager",
        experiences: [{
          company: "Acme", position: "Engineering Manager",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("likely-leader");
    });

    it("likely-leader fails with only weak interaction (reaction)", () => {
      const interactions: InteractionEvidence[] = [
        { type: "reaction", sourceId: "c3", targetId: "t1", targetName: "Manager", context: "reacted to post" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c3",
        name: "Manager Person",
        headline: "Engineering Manager at Acme",
        url: "https://linkedin.com/in/manager",
        experiences: [{
          company: "Acme", position: "Engineering Manager",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).not.toBe("likely-leader");
      expect(result.classification).toBe("same-company");
    });

    it("same-team requires 2+ strong/moderate interactions", () => {
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c6", targetId: "t1", targetName: "Peer", context: "endorsed" },
        { type: "comment", sourceId: "c6", targetId: "t1", targetName: "Peer", context: "commented" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c6",
        name: "Peer Person",
        headline: "Software Engineer at Acme",
        url: "https://linkedin.com/in/peer",
        experiences: [{
          company: "Acme", position: "Software Engineer",
          startDate: parseDateInfo("March 2021"),
          endDate: parseDateInfo("March 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021", "December 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-team");
    });

    it("same-team with 1 strong/moderate interaction + name clue", () => {
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c7", targetId: "t1", targetName: "Peer", context: "endorsed" },
      ];
      const clueNames = new Set(["clue peer"]);
      const validator = new DefaultCandidateValidator(interactions, clueNames);

      const candidate = makeProfile({
        id: "c7",
        name: "Clue Peer",
        headline: "Designer at Acme",
        url: "https://linkedin.com/in/clue-peer",
        experiences: [{
          company: "Acme", position: "Designer",
          startDate: parseDateInfo("June 2021"),
          endDate: parseDateInfo("June 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021", "December 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-team");
    });

    it("single endorsement alone does NOT qualify for same-team", () => {
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c6", targetId: "t1", targetName: "Peer", context: "endorsed" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c6",
        name: "Peer Person",
        headline: "Software Engineer at Acme",
        url: "https://linkedin.com/in/peer",
        experiences: [{
          company: "Acme", position: "Software Engineer",
          startDate: parseDateInfo("March 2021"),
          endDate: parseDateInfo("March 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021", "December 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-company");
    });

    it("single reaction does NOT qualify for same-team", () => {
      const interactions: InteractionEvidence[] = [
        { type: "reaction", sourceId: "r1", targetId: "t1", targetName: "Reactor", context: "reacted" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "r1",
        name: "Reactor Person",
        headline: "Analyst at Acme",
        url: "https://linkedin.com/in/reactor",
        experiences: [{
          company: "Acme", position: "Analyst",
          startDate: parseDateInfo("March 2021"),
          endDate: parseDateInfo("March 2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021", "December 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-company");
    });

    it("same-company when only confirmed overlap exists", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Test User",
        headline: "Analyst at Acme",
        url: "https://linkedin.com/in/test",
        experiences: [{
          company: "Acme", position: "Analyst",
          startDate: parseDateInfo("January 2021"),
          endDate: parseDateInfo("December 2022"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "June 2020", "June 2023");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-company");
      expect(result.overlap.confirmed).toBe(true);
      expect(result.overlap.months).toBeGreaterThanOrEqual(3);
    });

    it("insufficient-data when overlap < 3 months", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Brief",
        headline: "Intern at Acme",
        url: "https://linkedin.com/in/brief",
        experiences: [{
          company: "Acme", position: "Intern",
          startDate: parseDateInfo("January 2022"),
          endDate: parseDateInfo("February 2022"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2022", "December 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("insufficient-data");
    });

    it("insufficient-data when dates are year-only (unconfirmed overlap)", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c5",
        name: "Incomplete Dates",
        headline: "Engineer at Acme",
        url: "https://linkedin.com/in/incomplete",
        experiences: [{
          company: "Acme", position: "Engineer",
          startDate: parseDateInfo("2021"),
          endDate: parseDateInfo("2023"),
          isCurrent: false,
        }],
      });
      const company = makeCompanyCtx("Acme", "2020", "2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.overlap.confirmed).toBe(false);
      expect(result.overlap.months).toBeNull();
      expect(result.classification).toBe("insufficient-data");

      const missingEvidence = result.evidences.find((e) => e.category === "missing");
      expect(missingEvidence).toBeDefined();
    });
  });

  // --------------------------------------------------------------------------
  // EVIDENCE CATEGORIZATION TESTS
  // --------------------------------------------------------------------------
  describe("Evidence categorization", () => {
    it("categorizes strong interactions (comment, mention) as verified", () => {
      const interactions: InteractionEvidence[] = [
        { type: "comment", sourceId: "c1", targetId: "t1", targetName: "Person", context: "commented" },
        { type: "mention", sourceId: "c1", targetId: "t1", targetName: "Person", context: "mentioned" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c1",
        name: "Person",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/person",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      const interactionEvidences = result.evidences.filter(
        (e) => e.fact.includes("Interação")
      );
      for (const ev of interactionEvidences) {
        expect(ev.category).toBe("verified");
      }
    });

    it("categorizes weak interactions (reaction) as inferred, NOT explicit-clue", () => {
      const interactions: InteractionEvidence[] = [
        { type: "reaction", sourceId: "c1", targetId: "t1", targetName: "Person", context: "reacted" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c1",
        name: "Person",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/person",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      const reactionEvidence = result.evidences.find(
        (e) => e.fact.includes("reaction")
      );
      expect(reactionEvidence).toBeDefined();
      expect(reactionEvidence!.category).toBe("inferred");
      expect(reactionEvidence!.category).not.toBe("explicit-clue");
    });

    it("categorizes endorsement as inferred", () => {
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c1", targetId: "t1", targetName: "Person", context: "endorsed skills" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c1",
        name: "Person",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/person",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      const endorseEvidence = result.evidences.find(
        (e) => e.fact.includes("endorsement")
      );
      expect(endorseEvidence).toBeDefined();
      expect(endorseEvidence!.category).toBe("inferred");
    });

    it("categorizes name clue as explicit-clue", () => {
      const clueNames = new Set(["clue person"]);
      const validator = new DefaultCandidateValidator([], clueNames);

      const candidate = makeProfile({
        id: "c1",
        name: "Clue Person",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/clue",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      const clueEvidence = result.evidences.find(
        (e) => e.fact.includes("mencionado")
      );
      expect(clueEvidence).toBeDefined();
      expect(clueEvidence!.category).toBe("explicit-clue");
    });

    it("leadership title produces inferred evidence, never verified", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Leader",
        headline: "Director of Engineering at Acme",
        url: "https://linkedin.com/in/leader",
        experiences: [{
          company: "Acme", position: "Director",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      const leaderEvidence = result.evidences.find(
        (e) => e.fact.includes("liderança")
      );
      expect(leaderEvidence).toBeDefined();
      expect(leaderEvidence!.category).toBe("inferred");
    });
  });

  // --------------------------------------------------------------------------
  // OVERLAP PERIOD DESCRIPTION TESTS
  // --------------------------------------------------------------------------
  describe("Overlap period description", () => {
    it("includes correct intersection period, not individual start dates", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "ric",
        name: "Ricardo",
        headline: "Manager at TechStartup",
        url: "https://linkedin.com/in/ricardo",
        experiences: [{
          company: "TechStartup", position: "Manager",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("TechStartup", "March 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Ana" }), company);

      expect(result.overlap.confirmed).toBe(true);
      expect(result.overlap.periodDescription).toBeDefined();
      expect(result.overlap.periodDescription).toContain("Mar 2022");
      expect(result.overlap.periodDescription).not.toContain("Jan 2021");
    });

    it("shows 'atual' for current end dates", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Current",
        headline: "Dev at Co",
        url: "https://linkedin.com/in/current",
        experiences: [{
          company: "Co", position: "Dev",
          startDate: parseDateInfo("June 2022"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Co", "January 2022");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.overlap.periodDescription).toContain("Jun 2022");
      expect(result.overlap.periodDescription).toContain("atual");
    });
  });

  // --------------------------------------------------------------------------
  // EDGE CASES
  // --------------------------------------------------------------------------
  describe("Edge cases", () => {
    it("handles candidate with no matching experience at company", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Wrong Company",
        headline: "Dev at Other",
        url: "https://linkedin.com/in/wrong",
        experiences: [{
          company: "OtherCo", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.overlap.confirmed).toBe(false);
      expect(result.classification).toBe("insufficient-data");
    });

    it("handles candidate with empty experiences", () => {
      const validator = new DefaultCandidateValidator();

      const candidate = makeProfile({
        id: "c1",
        name: "Empty",
        headline: "",
        url: "",
        experiences: [],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("insufficient-data");
      expect(result.scores.identity).toBe(0);
    });

    it("multiple moderate interactions (3 endorsements) qualifies as same-team", () => {
      const interactions: InteractionEvidence[] = [
        { type: "endorsement", sourceId: "c1", targetId: "t1", targetName: "P", context: "skill1" },
        { type: "endorsement", sourceId: "c1", targetId: "t1", targetName: "P", context: "skill2" },
        { type: "endorsement", sourceId: "c1", targetId: "t1", targetName: "P", context: "skill3" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c1",
        name: "Multi Endorse",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/multi",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.scores.relationship).toBeLessThanOrEqual(5);
      expect(result.classification).toBe("same-team");
    });

    it("single weak interaction (reaction) with overlap gives same-company, not same-team", () => {
      const interactions: InteractionEvidence[] = [
        { type: "reaction", sourceId: "c1", targetId: "t1", targetName: "P", context: "reacted" },
      ];
      const validator = new DefaultCandidateValidator(interactions);

      const candidate = makeProfile({
        id: "c1",
        name: "Single React",
        headline: "Dev at Acme",
        url: "https://linkedin.com/in/react",
        experiences: [{
          company: "Acme", position: "Dev",
          startDate: parseDateInfo("January 2021"),
          isCurrent: true,
        }],
      });
      const company = makeCompanyCtx("Acme", "January 2021");
      const result = validator.validate(candidate, makeProfile({ id: "t1", name: "Target" }), company);

      expect(result.classification).toBe("same-company");
    });
  });
});
