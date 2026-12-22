import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it, vi } from "vitest";
import * as schema from "@/db/schema";
import { findOrCreateReferee } from "../referee";
import { normalizeLinkedInUrl } from "@/profile/normalize";

describe("indicado pelo link", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  it("normaliza o link", () => {
    expect(normalizeLinkedInUrl("https://www.LinkedIn.com/in/Lucas-Dias/?utm=1")).toBe("linkedin.com/in/lucas-dias");
  });

  it("cria o indicado sem conta uma vez só e importa experiências", async () => {
    const fetcher = vi.fn(async () => ({
      urn: "u", name: "Lucas", url: "", currentCompany: { urn: "company:1", name: "Itaú" },
      experience: [{ company: { urn: "company:1", name: "Itaú" }, position: "Dev", startDate: "2020", endDate: null, interval: "", period: "" }],
    }));
    const a = await findOrCreateReferee(db, "https://linkedin.com/in/lucas-dias/", fetcher);
    const b = await findOrCreateReferee(db, "linkedin.com/in/LUCAS-DIAS", fetcher);
    expect(a.isNew).toBe(true);
    expect(b).toMatchObject({ id: a.id, isNew: false });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
