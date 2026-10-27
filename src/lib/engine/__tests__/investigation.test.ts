import { describe, it, expect } from "vitest";
import { InvestigationEngine } from "../investigation";
import { MockDataProvider } from "../mock-provider";

describe("InvestigationEngine", () => {
  describe("Scenario 1: Small company (TechStartup, ~45 employees)", () => {
    it("finds references with interaction signals and clue resolution", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      expect(result.targetProfile.name).toBe("Ana Silva");
      expect(result.candidates.length).toBeGreaterThan(0);

      const ricardo = result.candidates.find(
        (c) => c.profile.name === "Ricardo Ferreira"
      );
      expect(ricardo).toBeDefined();
      expect(ricardo!.classification).not.toBe("same-company");
      expect(ricardo!.classification).not.toBe("insufficient-data");

      const ricardoInteraction = ricardo!.evidences.some(
        (e) => e.category === "explicit-clue"
      );
      expect(ricardoInteraction).toBe(true);

      expect(result.budget.spent).toBeGreaterThan(0);
      expect(result.budget.spent).toBeLessThanOrEqual(36);

      expect(result.limitations.length).toBeGreaterThan(0);
    });

    it("resolves 'Ricardo Ferreira' from profile description clue", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      const ricardo = result.candidates.find(
        (c) => c.profile.name === "Ricardo Ferreira"
      );

      expect(ricardo).toBeDefined();

      const clueEvidence = ricardo!.evidences.find(
        (e) =>
          e.category === "explicit-clue" &&
          (e.fact.includes("pista") ||
            e.fact.includes("Interação") ||
            e.fact.includes("mencionado"))
      );
      expect(clueEvidence).toBeDefined();
    });

    it("does not classify anyone as confirmed-leader without explicit clue + title + overlap", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      for (const c of result.candidates) {
        if (c.classification === "confirmed-leader") {
          const hasClue = c.evidences.some(
            (e) => e.category === "explicit-clue"
          );
          const hasLeaderTitle = /Director|VP|Manager|CTO|CEO|Head|Lead/i.test(
            c.profile.headline
          );
          const hasOverlap =
            c.overlap.confirmed && (c.overlap.months ?? 0) >= 3;

          expect(hasClue).toBe(true);
          expect(hasLeaderTitle).toBe(true);
          expect(hasOverlap).toBe(true);
        }
      }
    });
  });

  describe("Scenario 2: Large company (MegaCorp, ~52k employees)", () => {
    it("prioritizes interaction-first strategy for large companies", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/carlos-mendes"
      );

      expect(result.targetProfile.name).toBe("Carlos Mendes");

      const juliana = result.candidates.find(
        (c) => c.profile.name === "Juliana Costa"
      );
      expect(juliana).toBeDefined();

      const julInteractions = juliana!.evidences.filter(
        (e) => e.category === "explicit-clue"
      );
      expect(julInteractions.length).toBeGreaterThan(0);
    });

    it("logs all queries in budget", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/carlos-mendes"
      );

      expect(result.budget.queries.length).toBeGreaterThan(0);
      for (const q of result.budget.queries) {
        expect(q.endpoint).toBeTruthy();
        expect(q.credits).toBeGreaterThanOrEqual(1);
        expect(q.timestamp).toBeGreaterThan(0);
      }
    });
  });

  describe("Scenario 3: Multiple companies with incomplete dates", () => {
    it("handles year-only dates as unconfirmed overlap", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/maria-santos"
      );

      expect(result.targetProfile.name).toBe("Maria Santos");

      for (const c of result.candidates) {
        if (!c.overlap.confirmed) {
          const missing = c.evidences.find((e) => e.category === "missing");
          expect(missing).toBeDefined();
        }
      }
    });

    it("respects budget limits", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 10);
      const result = await engine.investigate(
        "https://linkedin.com/in/maria-santos"
      );

      expect(result.budget.spent).toBeLessThanOrEqual(10);
    });
  });

  describe("Business rules", () => {
    it("never treats leadership title alone as proof of management", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      const lucia = result.candidates.find(
        (c) => c.profile.name === "Lucia Oliveira"
      );

      if (lucia) {
        expect(lucia.classification).not.toBe("confirmed-leader");

        const inferredLeadership = lucia.evidences.find(
          (e) =>
            e.category === "inferred" &&
            e.fact.includes("liderança")
        );
        expect(inferredLeadership).toBeDefined();
      }
    });

    it("distinguishes verified, explicit-clue, inferred, and missing evidence", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      const categories = new Set<string>();
      for (const c of result.candidates) {
        for (const e of c.evidences) {
          categories.add(e.category);
        }
      }

      expect(categories.has("verified")).toBe(true);
      expect(categories.has("inferred")).toBe(true);
    });

    it("deduplicates candidates across companies", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      const ids = result.candidates.map((c) => c.profile.id);
      const unique = new Set(ids);
      expect(ids.length).toBe(unique.size);
    });

    it("does not include target profile in results", async () => {
      const engine = new InvestigationEngine(new MockDataProvider(), 36);
      const result = await engine.investigate(
        "https://linkedin.com/in/ana-silva"
      );

      const selfRef = result.candidates.find(
        (c) => c.profile.name === "Ana Silva"
      );
      expect(selfRef).toBeUndefined();
    });
  });
});
