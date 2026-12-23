import { describe, expect, it } from "vitest";
import { sameCompany } from "../common-company";

describe("empresa em comum", () => {
  it("ignora acento, caixa e sufixos", () => {
    expect(sameCompany("Conta Simples Soluções em Pagamentos Ltda", "Conta Simples")).toBe(true);
    expect(sameCompany("NUBANK", "Nubank")).toBe(true);
    expect(sameCompany("Itaú Unibanco S.A.", "itau unibanco")).toBe(true);
  });
  it("empresas diferentes não casam", () => {
    expect(sameCompany("Stone", "Stone Co Pagamentos")).toBe(true);
    expect(sameCompany("Stone", "Nubank")).toBe(false);
    expect(sameCompany("", "Nubank")).toBe(false);
  });
});
