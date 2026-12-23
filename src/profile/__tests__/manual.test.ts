import { describe, expect, it } from "vitest";
import { manualProfile, nameFromLinkedInUrl } from "../manual";

describe("modo manual (sem HDW)", () => {
  it("tira o nome do link", () => {
    expect(nameFromLinkedInUrl("https://linkedin.com/in/maria-silva-a1b2c3d4")).toBe("Maria Silva");
    expect(nameFromLinkedInUrl("linkedin.com/in/joao")).toBe("Joao");
  });
  it("empresa declarada vira vínculo atual", () => {
    const p = manualProfile("https://linkedin.com/in/x", "Ana", "Nubank");
    expect(p.experience[0].endDate).toBeNull();
    expect(p.experience[0].company.name).toBe("Nubank");
  });
  it("sem empresa fica com vínculo encerrado, e não informar deixa incerto", () => {
    expect(manualProfile("u", "A", null).experience[0].endDate).not.toBeNull();
    expect(manualProfile("u", "A", undefined).experience).toHaveLength(0);
  });
});
