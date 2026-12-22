import { describe, expect, it } from "vitest";
import { parseExtras } from "../extras";

describe("pedidos extras", () => {
  it("lê uma linha por pedido e * como obrigatório", () => {
    expect(parseExtras("*GitHub\nPortfólio\n\nPor que a gente?")).toEqual([
      { label: "GitHub", required: true, kind: "github" },
      { label: "Portfólio", required: false, kind: "portfolio" },
      { label: "Por que a gente?", required: false, kind: "question" },
    ]);
  });
  it("limita a 8", () => {
    expect(parseExtras(Array.from({ length: 12 }, (_, i) => `x${i}`).join("\n"))).toHaveLength(8);
  });
});
