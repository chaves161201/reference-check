import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applications, interviewOffers, jobs, notifications, proposals, users } from "@/db/schema";
import { notifyCompany } from "@/companies/notify";

type Db = NodePgDatabase<Record<string, unknown>>;

export const MAX_SLOTS = 5;

export type OfferResult = { ok: true; offerId: string } | { ok: false; reason: "no_slots" | "too_many_slots" | "past_slot" | "not_found" };

/** Empresa oferece de 1 a 5 horários futuros. A candidatura vai pra Entrevista. */
export async function offerInterview(
  database: unknown,
  applicationId: string,
  slots: Date[],
  message?: string,
): Promise<OfferResult> {
  const db = database as Db;
  if (slots.length === 0) return { ok: false, reason: "no_slots" };
  if (slots.length > MAX_SLOTS) return { ok: false, reason: "too_many_slots" };
  if (slots.some((s) => s.getTime() <= Date.now())) return { ok: false, reason: "past_slot" };
  const [a] = await db.select().from(applications).where(eq(applications.id, applicationId));
  if (!a) return { ok: false, reason: "not_found" };
  const [o] = await db
    .insert(interviewOffers)
    .values({ applicationId, slots, message: message?.trim() || null })
    .returning({ id: interviewOffers.id });
  await db.update(applications).set({ stage: "interview" }).where(eq(applications.id, applicationId));
  await db.insert(notifications).values({
    userId: a.candidateId,
    type: "interview_offered",
    title: "A empresa quer conversar com você",
    subtitle: "Escolha um horário",
    href: "/perfil?aba=candidaturas",
  });
  return { ok: true, offerId: o.id };
}

/** O candidato escolhe um dos horários oferecidos. */
export async function chooseSlot(database: unknown, candidateId: string, offerId: string, slot: Date) {
  const db = database as Db;
  const [o] = await db.select().from(interviewOffers).where(eq(interviewOffers.id, offerId));
  if (!o) return "not_found" as const;
  const [a] = await db.select().from(applications).where(eq(applications.id, o.applicationId));
  if (!a || a.candidateId !== candidateId) return "not_found" as const;
  if (o.chosen) return "already_chosen" as const;
  if (!o.slots.some((s) => s.getTime() === slot.getTime())) return "invalid_slot" as const;
  await db.update(interviewOffers).set({ chosen: slot }).where(eq(interviewOffers.id, offerId));
  const [job] = await db.select({ companyId: jobs.companyId, title: jobs.title }).from(jobs).where(eq(jobs.id, a.jobId));
  const [cand] = await db.select({ name: users.name }).from(users).where(eq(users.id, candidateId));
  if (job) await notifyCompany(db, job.companyId, { type: "slot_chosen", title: "Candidato escolheu horário", subtitle: `${cand?.name ?? "Alguém"} · ${job.title}`, href: `/empresa?c=${a.id}` });
  return "ok" as const;
}

export async function sendProposal(database: unknown, applicationId: string, message: string) {
  const db = database as Db;
  if (!message.trim()) return "message_required" as const;
  const [a] = await db.select().from(applications).where(eq(applications.id, applicationId));
  if (!a) return "not_found" as const;
  await db.insert(proposals).values({ applicationId, message: message.trim() });
  await db.update(applications).set({ stage: "offer" }).where(eq(applications.id, applicationId));
  await db.insert(notifications).values({
    userId: a.candidateId,
    type: "application_offer",
    title: "Você recebeu uma proposta",
    href: "/perfil?aba=candidaturas",
  });
  return "ok" as const;
}
