import { describe, expect, it } from "vitest";
import { RELATIONS, relationKey } from "../relations";

describe("relationKey", () => {
  it("reconhece os rótulos novos, os do indicado e os antigos", () => {
    expect(relationKey("Fui gestor(a) da pessoa · Nubank")).toBe("manager");
    expect(relationKey("Foi seu gestor(a)")).toBe("manager");
    expect(relationKey("Fui gestor(a) dele(a) · Nubank")).toBe("manager");
    expect(relationKey("Ele(a) foi meu gestor(a) · Nubank")).toBe("report");
    expect(relationKey("Colegas de outra área, na mesma empresa · X")).toBe("other_area");
    expect(relationKey("Cliente ou fornecedor")).toBe("client_vendor");
  });
  it("devolve nulo pra texto desconhecido e todas as opções do formulário têm chave", () => {
    expect(relationKey("Trabalhamos juntos")).toBeNull();
    for (const r of RELATIONS) expect(relationKey(r)).not.toBeNull();
  });
});
