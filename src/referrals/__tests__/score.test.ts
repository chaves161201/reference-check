import { describe, expect, it } from "vitest";
import { credibilityScore, referralScore, strength } from "../score";
import { parseScore } from "../grade-text";

describe("score da indicação", () => {
  it("sem histórico vale só a relação, com teto", () => {
    const base = { invitesSent: 2, invitesAccepted: 2, reachedInterview: 2, consistency: 1 };
    expect(credibilityScore({ ...base, relationStrength: 95 })).toBe(75);
    expect(credibilityScore({ ...base, relationStrength: 60 })).toBe(60);
  });

  it("com amostra mínima combina as quatro partes", () => {
    const v = credibilityScore({
      relationStrength: 80, invitesSent: 10, invitesAccepted: 8, reachedInterview: 4, consistency: 1,
    });
    // 80*.4 + 80*.25 + 50*.25 + 100*.1 = 74.5
    expect(v).toBe(75);
  });

  it("70% credibilidade e 30% texto", () => {
    expect(referralScore(80, 60)).toBe(74);
  });

  it("força usa as 3 melhores com pesos 3, 2, 1", () => {
    expect(strength([])).toBeNull();
    expect(strength([90])).toBe(90);
    expect(strength([60, 90, 80, 10])).toBe(Math.round((90 * 3 + 80 * 2 + 60) / 6));
  });

  it("lê a nota do JSON do modelo e rejeita lixo", () => {
    expect(parseScore('{"score": 82}')).toBe(82);
    expect(parseScore("sem nota")).toBeNull();
    expect(parseScore('{"score": 250}')).toBeNull();
  });
});

import { relationFromMonths } from "../apply-score";
describe("relação v0", () => {
  it("cresce com o tempo juntos e tem teto", () => {
    expect(relationFromMonths(0)).toBe(50);
    expect(relationFromMonths(36)).toBe(95);
    expect(relationFromMonths(100)).toBe(95);
  });
});
