import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { applyToJob, publishJob } from "../jobs";

describe("vagas e candidatura", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  async function company(status: "pending" | "approved", slug: string) {
    const [c] = await db.insert(schema.companies).values({ name: slug, slug, status }).returning();
    return c;
  }
  async function job(companyId: string, open = true) {
    const [j] = await db.insert(schema.jobs).values({ companyId, title: "Dev", status: open ? "open" : "draft" }).returning();
    return j;
  }
  async function candidate(name: string, accepted: number) {
    const [u] = await db.insert(schema.users).values({ name }).returning();
    const ids: string[] = [];
    for (let i = 0; i < accepted; i++) {
      const [r] = await db.insert(schema.users).values({ name: `${name}-ref${i}` }).returning();
      const [ref] = await db.insert(schema.referrals).values({ referrerId: r.id, refereeId: u.id, relation: "r", body: "b", status: "accepted" }).returning();
      ids.push(ref.id);
    }
    return { u, ids };
  }

  it("empresa pendente não publica", async () => {
    const c = await company("pending", "p1");
    const j = await job(c.id, false);
    expect(await publishJob(db, j.id)).toEqual({ ok: false, reason: "company_not_approved" });
  });

  it("plano gratuito para na 6ª vaga aberta", async () => {
    const c = await company("approved", "a1");
    for (let i = 0; i < 5; i++) await job(c.id, true);
    const sexta = await job(c.id, false);
    expect(await publishJob(db, sexta.id)).toEqual({ ok: false, reason: "plan_limit" });
  });

  it("sem indicação aceita não se candidata", async () => {
    const c = await company("approved", "a2");
    const j = await job(c.id);
    const { u } = await candidate("Sem", 0);
    expect(await applyToJob(db, u.id, j.id, [])).toEqual({ ok: false, reason: "no_referral" });
  });

  it("candidata com 1 a 3 indicações, não repete e respeita bloqueio", async () => {
    const c = await company("approved", "a3");
    const j = await job(c.id);
    const { u, ids } = await candidate("Com", 4);
    expect(await applyToJob(db, u.id, j.id, ids)).toEqual({ ok: false, reason: "too_many_referrals" });
    expect((await applyToJob(db, u.id, j.id, ids.slice(0, 2))).ok).toBe(true);
    expect(await applyToJob(db, u.id, j.id, ids.slice(0, 1))).toEqual({ ok: false, reason: "already_applied" });
    const j2 = await job(c.id);
    await db.insert(schema.blockedCompanies).values({ userId: u.id, companyId: c.id });
    expect(await applyToJob(db, u.id, j2.id, ids.slice(0, 1))).toEqual({ ok: false, reason: "blocked_company" });
  });

  it("não usa indicação de outra pessoa", async () => {
    const c = await company("approved", "a4");
    const j = await job(c.id);
    const a = await candidate("A", 1);
    const b = await candidate("B", 1);
    expect(await applyToJob(db, a.u.id, j.id, b.ids)).toEqual({ ok: false, reason: "invalid_referral" });
  });

  it("pedido extra obrigatório precisa de resposta", async () => {
    const c = await company("approved", "a5");
    const j = await job(c.id);
    const [ex] = await db.insert(schema.jobExtras).values({ jobId: j.id, kind: "github", label: "GitHub", required: true }).returning();
    const { u, ids } = await candidate("Ext", 1);
    expect(await applyToJob(db, u.id, j.id, ids)).toEqual({ ok: false, reason: "missing_extra" });
    const r = await applyToJob(db, u.id, j.id, ids, "oi", { [ex.id]: "github.com/x" });
    expect(r.ok).toBe(true);
    const [a] = await db.select().from(schema.applications).where((await import("drizzle-orm")).eq(schema.applications.candidateId, u.id));
    expect(a.extraAnswers).toEqual({ [ex.id]: "github.com/x" });
  });
});
