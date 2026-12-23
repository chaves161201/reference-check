import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { ineligibleForCompany } from "../eligibility";

describe("RN-001 na candidatura", () => {
  const db = drizzle(new PGlite(), { schema });
  let stone: string;
  let nubank: string;
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    [{ id: stone }] = await db.insert(schema.companies).values({ name: "Stone", slug: "stone", linkedinUrn: "company:9", status: "approved" }).returning();
    [{ id: nubank }] = await db.insert(schema.companies).values({ name: "Nubank", slug: "nubank", linkedinUrn: "company:1", status: "approved" }).returning();
  }, 60000);

  async function person(name: string, exp: [string, string, string | null][]) {
    const [u] = await db.insert(schema.users).values({ name }).returning();
    if (exp.length) await db.insert(schema.experiences).values(exp.map(([urn, companyName, endDate]) => ({ userId: u.id, companyUrn: urn, companyName, title: "Dev", endDate })));
    return u;
  }

  it("colega atual não vale pra vaga da empresa dos dois", async () => {
    const cand = await person("Cand", [["company:9", "Stone", null]]);
    const amiga = await person("Amiga", [["company:9", "Stone", null]]);
    const r = await ineligibleForCompany(db, stone, cand.id, [{ id: "r1", referrerId: amiga.id }]);
    expect(r.has("r1")).toBe(true);
  });

  it("a mesma indicação vale pra vaga de outra empresa", async () => {
    const cand = await person("Cand2", [["company:9", "Stone", null]]);
    const amiga = await person("Amiga2", [["company:9", "Stone", null]]);
    const r = await ineligibleForCompany(db, nubank, cand.id, [{ id: "r1", referrerId: amiga.id }]);
    expect(r.size).toBe(0);
  });

  it("ex-colega que saiu vale mesmo na empresa", async () => {
    const cand = await person("Cand3", [["company:9", "Stone", null]]);
    const ex = await person("Ex", [["company:9", "Stone", "2023"]]);
    const r = await ineligibleForCompany(db, stone, cand.id, [{ id: "r1", referrerId: ex.id }]);
    expect(r.size).toBe(0);
  });

  it("candidato sem experiências: quem trabalha na empresa da vaga não vale", async () => {
    const cand = await person("Cand4", []);
    const amiga = await person("Amiga4", [["", "stone", null]]);
    const r = await ineligibleForCompany(db, stone, cand.id, [{ id: "r1", referrerId: amiga.id }]);
    expect(r.has("r1")).toBe(true);
  });
});
