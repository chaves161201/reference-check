import { describe, expect, it } from "vitest";
import { durationText, formatMonth, groupExperiences, type Exp } from "../group-experiences";

const e = (company: string, title: string, start: string | null, end: string | null, extra: Partial<Exp> = {}): Exp => ({
  company, urn: null, title, start, end, location: null, description: null, ...extra,
});

describe("experiências estilo LinkedIn", () => {
  it("datas só com mês", () => {
    expect(formatMonth("2026-03")).toBe("mar/2026");
    expect(formatMonth("2022")).toBe("2022");
    expect(formatMonth("declarado")).toBeNull();
  });
  it("duração em anos e meses", () => {
    expect(durationText(14)).toBe("1 ano 2 meses");
    expect(durationText(1)).toBe("1 mês");
    expect(durationText(24)).toBe("2 anos");
  });
  it("agrupa cargos seguidos na mesma empresa e soma o tempo", () => {
    const now = 2026 * 12 + 11; // dez/2026
    const g = groupExperiences(
      [
        e("Conta Simples", "Especialista", "2026-06", null),
        e("Conta Simples", "Coordenador", "2026-03", "2026-06"),
        e("Conta Simples", "SDR", "2024-10", "2024-12"),
        e("Push Matcha", "Sales", "2022-05", "2023-07"),
      ],
      now,
    );
    expect(g).toHaveLength(2);
    expect(g[0].roles).toHaveLength(3);
    expect(g[0].current).toBe(true);
    expect(g[0].roles[0].period).toBe("jun/2026 – hoje");
    expect(g[0].duration).toBe("2 anos 3 meses");
    expect(g[1].roles[0].period).toBe("mai/2022 – jul/2023");
    expect(g[1].duration).toBe("1 ano 3 meses");
  });
  it("urn igual agrupa mesmo com nome diferente", () => {
    const g = groupExperiences([e("X Ltda", "a", "2024-01", null, { urn: "company:1" }), e("X", "b", "2023-01", "2023-12", { urn: "company:1" })], 2026 * 12);
    expect(g).toHaveLength(1);
  });
});

import { byRecent } from "../queries";

describe("ordem das experiências", () => {
  it("atual primeiro e depois por início mais recente, mesmo com linhas fora de ordem", () => {
    const rows = [
      { startDate: "2022-05", endDate: "2023-07", n: "Push" },
      { startDate: "2026-06", endDate: null, n: "Atual" },
      { startDate: "2024-01", endDate: "2024-09", n: "SDR" },
    ];
    expect([...rows].sort(byRecent).map((r) => r.n)).toEqual(["Atual", "SDR", "Push"]);
  });
});
