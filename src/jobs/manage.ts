import { and, eq, inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applications, jobExtras, jobs } from "@/db/schema";
import { moveApplication } from "./funnel";

type Db = NodePgDatabase<Record<string, unknown>>;

/** A vaga só vale se for da empresa (evita mexer em vaga de outra). */
export async function ownJob(database: unknown, companyId: string, jobId: string) {
  const db = database as Db;
  const [j] = await db.select().from(jobs).where(and(eq(jobs.id, jobId), eq(jobs.companyId, companyId)));
  return j ?? null;
}

/** Pausa: sai do ar, mantém candidatos e pode voltar com Publicar. */
export async function pauseJob(database: unknown, companyId: string, jobId: string) {
  const db = database as Db;
  if (!(await ownJob(db, companyId, jobId))) return "not_found" as const;
  await db.update(jobs).set({ status: "draft" }).where(eq(jobs.id, jobId));
  return "ok" as const;
}

/** Encerra: fecha a vaga e responde quem ainda está no funil com o motivo. */
export async function closeJob(database: unknown, companyId: string, jobId: string, message?: string) {
  const db = database as Db;
  if (!(await ownJob(db, companyId, jobId))) return { ok: false as const };
  await db.update(jobs).set({ status: "closed" }).where(eq(jobs.id, jobId));
  const pending = await db
    .select({ id: applications.id })
    .from(applications)
    .where(and(eq(applications.jobId, jobId), inArray(applications.stage, ["new", "review", "interview", "offer"])));
  const text = message?.trim() || "A empresa encerrou essa vaga e não vai seguir com o processo.";
  for (const a of pending) await moveApplication(db, a.id, "rejected", { reason: "Vaga encerrada", message: text });
  return { ok: true as const, answered: pending.length };
}

/** Copia a vaga (e os pedidos extras) como rascunho. */
export async function duplicateJob(database: unknown, companyId: string, jobId: string) {
  const db = database as Db;
  const j = await ownJob(db, companyId, jobId);
  if (!j) return null;
  const [copy] = await db
    .insert(jobs)
    .values({ companyId, title: `${j.title} (cópia)`, role: j.role, seniority: j.seniority, workModel: j.workModel, city: j.city, country: j.country, salaryMin: j.salaryMin, salaryMax: j.salaryMax, description: j.description, exclusive: j.exclusive, status: "draft" })
    .returning({ id: jobs.id });
  const extras = await db.select().from(jobExtras).where(eq(jobExtras.jobId, jobId));
  if (extras.length) await db.insert(jobExtras).values(extras.map((e) => ({ jobId: copy.id, kind: e.kind, label: e.label, required: e.required })));
  return copy.id;
}

export interface JobPatch {
  title: string;
  role: string | null;
  city: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  workModel: string;
  description: string;
  exclusive: boolean;
}

export async function updateJob(database: unknown, companyId: string, jobId: string, patch: JobPatch) {
  const db = database as Db;
  if (!(await ownJob(db, companyId, jobId))) return "not_found" as const;
  if (!patch.title.trim()) return "title_required" as const;
  await db.update(jobs).set({ ...patch, title: patch.title.trim() }).where(eq(jobs.id, jobId));
  return "ok" as const;
}
