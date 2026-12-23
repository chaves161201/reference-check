import { afterEach, describe, expect, it, vi } from "vitest";
import { withExactExperience } from "../hdw-client";
import type { HdwProfileResponse } from "../discovery";

afterEach(() => vi.unstubAllGlobals());

const base = (): HdwProfileResponse => ({
  name: "A",
  headline: "",
  url: "u",
  alias: null,
  urn: { type: "fsd_profile", value: "ACoAAC" },
  experience: [
    { company: { name: "X", urn: { type: "company", value: "1" } }, position: "Pre-Sales Coordinator", start_date: "2024-12", end_date: "2025-09", interval: "", period: null, location: "São Paulo, Brazil" },
  ] as never,
});

describe("cargos exatos do LinkedIn", () => {
  it("usa os cargos do endpoint de experiências", async () => {
    vi.stubEnv("ANYSITE_API_KEY", "k");
    const f = vi.fn(async (_url: string, init: { body: string }) => ({
      ok: true,
      json: async () => [{ position: "Supervisor de Pré-Vendas", location: "São Paulo, Brasil", interval: "x" }],
      _b: init.body,
    }));
    vi.stubGlobal("fetch", f);
    const p = await withExactExperience(base());
    expect(p.experience[0].position).toBe("Supervisor de Pré-Vendas");
    expect(p.experience[0].company.name).toBe("X");
    expect(JSON.parse(f.mock.calls[0][1].body).urn).toBe("fsd_profile:ACoAAC");
  });
  it("se o endpoint falhar, mantém o perfil", async () => {
    vi.stubGlobal("fetch", async () => ({ ok: false, status: 500, text: async () => "x" }));
    const p = await withExactExperience(base());
    expect(p.experience[0].position).toBe("Pre-Sales Coordinator");
  });
});
