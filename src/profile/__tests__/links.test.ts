import { describe, expect, it } from "vitest";
import { cleanLinks, normalizeLinkUrl } from "../links";

describe("links úteis", () => {
  it("aceita com ou sem https e recusa o resto", () => {
    expect(normalizeLinkUrl("github.com/arthur")).toBe("https://github.com/arthur");
    expect(normalizeLinkUrl("http://site.com.br")).toBe("http://site.com.br/");
    expect(normalizeLinkUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeLinkUrl("sem ponto")).toBeNull();
    expect(normalizeLinkUrl("localhost")).toBeNull();
    expect(normalizeLinkUrl("")).toBeNull();
  });
  it("limpa a lista: tipo inválido vira outro, repetida sai, máximo 6", () => {
    const urls = ["github.com/a", "github.com/a", "x.com/y", "", "a.com", "b.com", "c.com", "d.com", "e.com"];
    const kinds = ["github", "github", "nope", "site", "site", "site", "site", "site", "site"];
    const r = cleanLinks(kinds, urls);
    expect(r).toHaveLength(6);
    expect(r[1].kind).toBe("other");
  });
});
