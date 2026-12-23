import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { chooseSlot, offerInterview, sendProposal } from "../interview";
import { saveTalent, searchCandidates } from "@/companies/talents";

describe("entrevista, proposta e talentos", () => {
  const db = drizzle(new PGlite(), { schema });
  let appId = "", candId = "", coId = "";
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    const [c] = await db.insert(schema.companies).values({ name: "Nubank", slug: "nu", status: "approved", linkedinUrn: "company:1" }).returning();
    coId = c.id;
    const [j] = await db.insert(schema.jobs).values({ companyId: c.id, title: "Dev", status: "open" }).returning();
    const [u] = await db.insert(schema.users).values({ name: "Cand" }).returning();
    candId = u.id;
    const [a] = await db.insert(schema.applications).values({ jobId: j.id, candidateId: u.id }).returning();
    appId = a.id;
  }, 60000);

  const future = (h: number) => new Date(Date.now() + h * 3600_000);

  it("oferece até 5 horários futuros", async () => {
    expect(await offerInterview(db, appId, [])).toEqual({ ok: false, reason: "no_slots" });
    expect(await offerInterview(db, appId, [1, 2, 3, 4, 5, 6].map(future))).toEqual({ ok: false, reason: "too_many_slots" });
    expect(await offerInterview(db, appId, [new Date(Date.now() - 1000)])).toEqual({ ok: false, reason: "past_slot" });
  });

  it("candidato escolhe um horário oferecido, uma vez só", async () => {
    const s = [future(24), future(48)];
    const r = await offerInterview(db, appId, s);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(await chooseSlot(db, candId, r.offerId, future(99))).toBe("invalid_slot");
    expect(await chooseSlot(db, candId, r.offerId, s[1])).toBe("ok");
    expect(await chooseSlot(db, candId, r.offerId, s[0])).toBe("already_chosen");
  });

  it("proposta exige mensagem e move pra Proposta", async () => {
    expect(await sendProposal(db, appId, " ")).toBe("message_required");
    expect(await sendProposal(db, appId, "Queremos você")).toBe("ok");
  });

  it("busca ativa exclui sem conta, bloqueados e quem trabalha na empresa", async () => {
    const mk = async (name: string, withAccount: boolean, exp?: [string, string]) => {
      const [u] = await db.insert(schema.users).values({ name, consentAt: withAccount ? new Date() : null }).returning();
      await db.insert(schema.candidateProfiles).values({ userId: u.id });
      if (exp) await db.insert(schema.experiences).values({ userId: u.id, companyUrn: exp[0], companyName: exp[1], title: "x", endDate: null });
      return u;
    };
    await mk("Aberto", true, ["company:9", "Outra"]);
    await mk("SemConta", false);
    await mk("Funcionario", true, ["company:1", "Nubank"]);
    const b = await mk("Bloqueou", true);
    await db.insert(schema.blockedCompanies).values({ userId: b.id, companyId: coId });
    expect((await searchCandidates(db, coId)).map((x) => x.name)).toEqual(["Aberto"]);
  });

  it("salva talento numa lista sem duplicar", async () => {
    await saveTalent(db, coId, "Design", candId);
    await saveTalent(db, coId, "Design", candId);
    expect(await db.select().from(schema.talentItems)).toHaveLength(1);
  });
});
