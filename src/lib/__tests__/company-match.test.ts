import { describe, it, expect } from "vitest";
import { isSameCompany, isSameCompanyRelaxed } from "../company-match";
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

  it("returns false when both URNs exist but differ", () => {
    const a = company({ urn: "company:1", name: "Conta Simples" });
    const b = company({ urn: "company:2", name: "Nubank" });
    expect(isSameCompany(a, b)).toBe(false);
  });

  it("returns null (ambiguous) when URNs differ but names match", () => {
    const a = company({ urn: "company:1", name: "Digital Services" });
    const b = company({ urn: "company:2", name: "Digital Services" });
    expect(isSameCompany(a, b)).toBeNull();
  });

  it("returns false when both URNs and names differ", () => {
    const a = company({ urn: "company:1", name: "Digital Services" });
    const b = company({ urn: "company:2", name: "Tech Corp" });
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
    const a = company({ urn: "", name: "ABContaCerta" });
    const b = company({ urn: "", name: "ABContaCerta Technologies International Corp" });
    expect(isSameCompany(a, b)).toBe(false);
  });

  it("returns null for short generic names without URN", () => {
    const a = company({ urn: "", name: "Digital" });
    const b = company({ urn: "", name: "Digital" });
    expect(isSameCompany(a, b)).toBeNull();
  });

  it("matches by name when one side has URN and the other does not", () => {
    const a = company({ urn: "company:123", name: "Conta Simples" });
    const b = company({ urn: "", name: "Conta Simples" });
    expect(isSameCompany(a, b)).toBe(true);
  });
});

describe("isSameCompanyRelaxed", () => {
  it("matches by URN when both have it", () => {
    const a = company({ urn: "company:123", name: "Conta Simples" });
    const b = company({ urn: "company:123", name: "Conta Simples S.A." });
    expect(isSameCompanyRelaxed(a, b)).toBe(true);
  });

  it("matches by name even when URNs differ (key case: API URN mismatch)", () => {
    const a = company({ urn: "company:123", name: "Conta Simples" });
    const b = company({ urn: "company:456", name: "Conta Simples" });
    expect(isSameCompanyRelaxed(a, b)).toBe(true);
  });

  it("matches by alias even when URNs differ", () => {
    const a = company({ urn: "company:123", name: "Conta Simples", alias: "contasimples" });
    const b = company({ urn: "company:456", name: "CS Ltda", alias: "contasimples" });
    expect(isSameCompanyRelaxed(a, b)).toBe(true);
  });

  it("rejects completely different companies with different URNs", () => {
    const a = company({ urn: "company:123", name: "Conta Simples" });
    const b = company({ urn: "company:456", name: "Nubank" });
    expect(isSameCompanyRelaxed(a, b)).toBe(false);
  });

  it("returns false when either is null", () => {
    expect(isSameCompanyRelaxed(null, company())).toBe(false);
    expect(isSameCompanyRelaxed(company(), null)).toBe(false);
  });

  it("handles substring name match with different URNs", () => {
    const a = company({ urn: "company:111", name: "Conta Simples" });
    const b = company({ urn: "company:222", name: "Conta Simples Brasil" });
    expect(isSameCompanyRelaxed(a, b)).toBe(true);
  });
});
