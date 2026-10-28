import { describe, it, expect } from "vitest";
import { isSameCompany } from "../company-match";
import type { CompanyIdentifier } from "../linkedin-types";

function company(overrides: Partial<CompanyIdentifier> = {}): CompanyIdentifier {
  return { urn: "company:1", name: "Acme Corp", ...overrides };
}

describe("isSameCompany", () => {
  it("returns true when URNs match", () => {
    const a = company({ urn: "company:12999304", name: "Conta Simples" });
    const b = company({ urn: "company:12999304", name: "Conta Simples S.A." });
    expect(isSameCompany(a, b)).toBe(true);
  });

  it("returns true when aliases match", () => {
    const a = company({ urn: "", name: "Conta Simples", alias: "contasimples" });
    const b = company({ urn: "", name: "Conta Simples Ltda", alias: "contasimples" });
    expect(isSameCompany(a, b)).toBe(true);
  });

  it("returns true when normalized names match exactly", () => {
    const a = company({ urn: "", name: "Conta Simples" });
    const b = company({ urn: "", name: "conta simples" });
    expect(isSameCompany(a, b)).toBe(true);
  });

  it("returns true for names with diacritics vs without", () => {
    const a = company({ urn: "", name: "Café do Brasil" });
    const b = company({ urn: "", name: "Cafe do Brasil" });
    expect(isSameCompany(a, b)).toBe(true);
  });

  it("returns false when companies are clearly different", () => {
    const a = company({ urn: "company:1", name: "Conta Simples" });
    const b = company({ urn: "company:2", name: "Nubank" });
    expect(isSameCompany(a, b)).toBe(false);
  });

  it("returns null when either identifier is null", () => {
    const a = company();
    expect(isSameCompany(a, null)).toBeNull();
    expect(isSameCompany(null, a)).toBeNull();
    expect(isSameCompany(null, null)).toBeNull();
  });

  it("returns null when both names are empty and no URN/alias", () => {
    const a = company({ urn: "", name: "", alias: undefined });
    const b = company({ urn: "", name: "", alias: undefined });
    expect(isSameCompany(a, b)).toBeNull();
  });

  it("handles substring match for similar company names", () => {
    const a = company({ urn: "", name: "Conta Simples" });
    const b = company({ urn: "", name: "Conta Simples Brasil" });
    expect(isSameCompany(a, b)).toBe(true);
  });

  it("rejects substring match when names are too different in length", () => {
    const a = company({ urn: "", name: "AB" });
    const b = company({ urn: "", name: "AB Technologies International Corp" });
    expect(isSameCompany(a, b)).toBe(false);
  });
});
