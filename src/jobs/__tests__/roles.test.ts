import { describe, expect, it } from "vitest";
import { canonicalRole, roleMatches } from "../roles";

describe("base de cargos", () => {
  it("normaliza escrita para o nome oficial", () => {
    expect(canonicalRole("desenvolvedor backend senior")).toBe("Desenvolvedor Backend Sênior");
    expect(canonicalRole("  SDR  pleno ")).toBe("SDR Pleno");
    expect(canonicalRole("cargo inventado")).toBeNull();
  });
  it("seguir o cargo base pega todos os níveis", () => {
    expect(roleMatches("Desenvolvedor Backend Sênior", "Desenvolvedor Backend")).toBe(true);
    expect(roleMatches("Desenvolvedor Backend Sênior", "Desenvolvedor Backend Pleno")).toBe(false);
    expect(roleMatches("Desenvolvedor Backend", "Desenvolvedor Back")).toBe(false);
  });
});
