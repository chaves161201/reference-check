import { describe, expect, it } from "vitest";
import { extRef, parseExtRef } from "../feed-user";

describe("empresa seguida antes de entrar", () => {
  it("guarda nome e slug do LinkedIn e lê de volta", () => {
    expect(parseExtRef(extRef("Nubank", "nubank"))).toEqual({ name: "Nubank", slug: "nubank" });
  });
  it("aceita o formato antigo, só com o nome", () => {
    expect(parseExtRef("Stone")).toEqual({ name: "Stone", slug: null });
  });
});
