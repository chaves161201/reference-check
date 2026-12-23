import { describe, expect, it } from "vitest";
import { parseAnalysis } from "../grade-text";

describe("análise do texto da indicação", () => {
  it("lê o JSON da IA, mesmo com texto em volta", () => {
    const a = parseAnalysis('Segue: {"score": 72, "projeto": true, "resultado": false, "jeito": true, "dica": "Cite um número."} ok');
    expect(a).toEqual({ score: 72, projeto: true, resultado: false, jeito: true, dica: "Cite um número." });
  });
  it("rejeita nota fora de 0 a 100 e lixo", () => {
    expect(parseAnalysis('{"score": 150}')).toBeNull();
    expect(parseAnalysis("sem json")).toBeNull();
  });
});
