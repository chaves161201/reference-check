import { describe, expect, it } from "vitest";
import { canonicalRole, roleMatches } from "../roles";

describe("base de cargos", () => {
  it("normaliza escrita para o nome oficial", () => {
    expect(canonicalRole("DESENVOLVEDOR  backend")).toBe("Desenvolvedor Backend");
    expect(canonicalRole("  sdr ")).toBe("SDR");
    expect(canonicalRole("analista de pre vendas")).toBe("Analista de Pré-Vendas");
    expect(canonicalRole("Desenvolvedor Backend Sênior")).toBeNull();
    expect(canonicalRole("cargo inventado")).toBeNull();
  });
  it("vaga com nível no texto ainda casa com o cargo", () => {
    expect(roleMatches("Desenvolvedor Backend Sênior", "Desenvolvedor Backend")).toBe(true);
    expect(roleMatches("Desenvolvedor Backend", "Desenvolvedor Backend")).toBe(true);
    expect(roleMatches("Desenvolvedor Backend", "Desenvolvedor Back")).toBe(false);
  });
});
