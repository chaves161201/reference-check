import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { listFeed, searchCompanies } from "../feed";
import { moveApplication } from "../funnel";
import { reviewCompany } from "@/companies/review";

describe("feed, busca, funil e revisão", () => {
  const db = drizzle(new PGlite(), { schema });
  let userId = "";
  let nubankId = "";
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    const [u] = await db.insert(schema.users).values({ name: "U" }).returning();
    userId = u.id;
    const [nu] = await db.insert(schema.companies).values({ name: "Nubank", slug: "nu", status: "approved" }).returning();
    const [st] = await db.insert(schema.companies).values({ name: "Stone", slug: "st", status: "approved" }).returning();
    const [pend] = await db.insert(schema.companies).values({ name: "Pendente", slug: "pe" }).returning();
    nubankId = nu.id;
    await db.insert(schema.jobs).values([
      { companyId: nu.id, title: "Backend Sênior", status: "open", workModel: "remote" },
      { companyId: st.id, title: "Frontend", status: "open", exclusive: true },
      { companyId: st.id, title: "Rascunho", status: "draft" },
      { companyId: pend.id, title: "Da pendente", status: "open" },
    ]);
  }, 60000);

  it("só vagas abertas de empresas aprovadas", async () => {
    const f = await listFeed(db, userId);
    expect(f.map((x) => x.title).sort()).toEqual(["Backend Sênior", "Frontend"]);
  });
  it("filtra por modelo, exclusiva e busca", async () => {
    expect((await listFeed(db, userId, { workModel: ["remote"] })).map((x) => x.title)).toEqual(["Backend Sênior"]);
    expect((await listFeed(db, userId, { exclusiveOnly: true })).map((x) => x.title)).toEqual(["Frontend"]);
    expect((await listFeed(db, userId, { q: "stone" })).map((x) => x.title)).toEqual(["Frontend"]);
  });
  it("esconde empresa bloqueada", async () => {
    await db.insert(schema.blockedCompanies).values({ userId, companyId: nubankId, origin: "auto" });
    expect((await listFeed(db, userId)).map((x) => x.title)).toEqual(["Frontend"]);
  });
  it("busca de empresa que não existe volta vazia", async () => {
    expect(await searchCompanies(db, "Inexistente")).toEqual([]);
    expect((await searchCompanies(db, "stone"))[0].name).toBe("Stone");
  });
  it("recusa exige motivo e avisa o candidato", async () => {
    const [j] = await db.select().from(schema.jobs).limit(1);
    const [a] = await db.insert(schema.applications).values({ jobId: j.id, candidateId: userId }).returning();
    expect(await moveApplication(db, a.id, "rejected")).toBe("reason_required");
    expect(await moveApplication(db, a.id, "rejected", { reason: "Perfil", message: "Obrigado" })).toBe("ok");
    const n = await db.select().from(schema.notifications);
    expect(n.some((x) => x.type === "application_rejected" && x.userId === userId)).toBe(true);
  });
  it("revisão aprova só empresa pendente", async () => {
    const [p] = await db.select().from(schema.companies).where((await import("drizzle-orm")).eq(schema.companies.slug, "pe"));
    expect(await reviewCompany(db, p.id, true)).toBe("ok");
    expect(await reviewCompany(db, p.id, false)).toBe("already_reviewed");
  });
});
