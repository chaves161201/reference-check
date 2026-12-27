import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { closeJob, duplicateJob, ownJob, pauseJob, updateJob } from "../manage";

describe("gestão de vagas da empresa", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  async function setup(slug: string) {
    const [c] = await db.insert(schema.companies).values({ name: slug, slug, status: "approved" }).returning();
    const [j] = await db.insert(schema.jobs).values({ companyId: c.id, title: "Dev", description: "## Sobre\nx", status: "open" }).returning();
    return { c, j };
  }

  it("só mexe em vaga da própria empresa", async () => {
    const a = await setup("ma");
    const b = await setup("mb");
    expect(await ownJob(db, a.c.id, b.j.id)).toBeNull();
    expect(await pauseJob(db, a.c.id, b.j.id)).toBe("not_found");
    expect((await closeJob(db, a.c.id, b.j.id)).ok).toBe(false);
    expect(await duplicateJob(db, a.c.id, b.j.id)).toBeNull();
  });

  it("pausa e volta pra rascunho", async () => {
    const { c, j } = await setup("mp");
    expect(await pauseJob(db, c.id, j.id)).toBe("ok");
    const [x] = await db.select().from(schema.jobs).where(eq(schema.jobs.id, j.id));
    expect(x.status).toBe("draft");
  });

  it("encerrar fecha a vaga e responde quem está no funil, menos quem já foi contratado", async () => {
    const { c, j } = await setup("mc");
    const mk = async (n: string, stage: "new" | "interview" | "hired") => {
      const [u] = await db.insert(schema.users).values({ name: n }).returning();
      const [a] = await db.insert(schema.applications).values({ jobId: j.id, candidateId: u.id, stage }).returning();
      return { u, a };
    };
    const n1 = await mk("novo", "new");
    const n2 = await mk("entrevista", "interview");
    const h = await mk("contratado", "hired");
    const r = await closeJob(db, c.id, j.id, "Mudamos o plano.");
    expect(r).toEqual({ ok: true, answered: 2 });
    const stage = async (id: string) => (await db.select().from(schema.applications).where(eq(schema.applications.id, id)))[0].stage;
    expect(await stage(n1.a.id)).toBe("rejected");
    expect(await stage(n2.a.id)).toBe("rejected");
    expect(await stage(h.a.id)).toBe("hired");
    const notes = await db.select().from(schema.notifications).where(eq(schema.notifications.userId, n1.u.id));
    expect(notes.length).toBe(1);
    const [job] = await db.select().from(schema.jobs).where(eq(schema.jobs.id, j.id));
    expect(job.status).toBe("closed");
  });

  it("duplica como rascunho com os pedidos extras", async () => {
    const { c, j } = await setup("md");
    await db.insert(schema.jobExtras).values({ jobId: j.id, kind: "text", label: "GitHub", required: true });
    const id = await duplicateJob(db, c.id, j.id);
    expect(id).not.toBeNull();
    const [copy] = await db.select().from(schema.jobs).where(eq(schema.jobs.id, id!));
    expect(copy.status).toBe("draft");
    expect(copy.title).toBe("Dev (cópia)");
    const ex = await db.select().from(schema.jobExtras).where(eq(schema.jobExtras.jobId, id!));
    expect(ex.map((e) => e.label)).toEqual(["GitHub"]);
  });

  it("edita a vaga e exige título", async () => {
    const { c, j } = await setup("me");
    const patch = { title: "Backend Sênior", role: null, city: "SP", salaryMin: 1, salaryMax: 2, workModel: "remote", description: "novo", exclusive: true };
    expect(await updateJob(db, c.id, j.id, patch)).toBe("ok");
    expect(await updateJob(db, c.id, j.id, { ...patch, title: "  " })).toBe("title_required");
    const [x] = await db.select().from(schema.jobs).where(eq(schema.jobs.id, j.id));
    expect([x.title, x.city, x.exclusive]).toEqual(["Backend Sênior", "SP", true]);
  });
});
