import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applicationReferrals, applications, companies, contactRequests, jobs, notifications, referrals, users } from "@/db/schema";
import { notifyCompany } from "./notify";

type Db = NodePgDatabase<Record<string, unknown>>;

/** A empresa pede pra falar com quem indicou o candidato. Só vale pra indicação levada em destaque na candidatura. */
export async function requestContact(database: unknown, companyId: string, applicationId: string, referralId: string) {
  const db = database as Db;
  const [row] = await db
    .select({ referrerId: referrals.referrerId, candidate: users.name, companyName: companies.name })
    .from(applicationReferrals)
    .innerJoin(applications, eq(applications.id, applicationReferrals.applicationId))
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .innerJoin(referrals, eq(referrals.id, applicationReferrals.referralId))
    .innerJoin(users, eq(users.id, applications.candidateId))
    .where(and(eq(applicationReferrals.applicationId, applicationId), eq(applicationReferrals.referralId, referralId), eq(jobs.companyId, companyId)));
  if (!row) return "not_found" as const;
  const [dup] = await db.select().from(contactRequests).where(and(eq(contactRequests.applicationId, applicationId), eq(contactRequests.referrerId, row.referrerId)));
  if (dup) return "duplicate" as const;
  await db.insert(contactRequests).values({ applicationId, companyId, referrerId: row.referrerId });
  await db.insert(notifications).values({
    userId: row.referrerId,
    type: "contact_requested",
    title: `${row.companyName} quer falar com você`,
    subtitle: `Sobre a indicação de ${row.candidate}. Você decide se aceita.`,
    href: "/perfil?aba=pedidos",
  });
  return "ok" as const;
}

/** Quem indicou aceita ou recusa. Ao aceitar, a empresa é avisada e passa a ver o e-mail dele. */
export async function respondContact(database: unknown, requestId: string, referrerId: string, accept: boolean) {
  const db = database as Db;
  const [req] = await db.select().from(contactRequests).where(and(eq(contactRequests.id, requestId), eq(contactRequests.referrerId, referrerId)));
  if (!req || req.status !== "sent") return "not_found" as const;
  await db.update(contactRequests).set({ status: accept ? "accepted" : "declined" }).where(eq(contactRequests.id, req.id));
  if (accept) {
    const [me] = await db.select({ name: users.name }).from(users).where(eq(users.id, referrerId));
    await notifyCompany(db, req.companyId, {
      type: "contact_accepted",
      title: `${me?.name ?? "Quem indicou"} aceitou falar com você`,
      subtitle: "O contato aparece na candidatura",
      href: `/empresa?c=${req.applicationId}`,
    });
  }
  return accept ? ("accepted" as const) : ("declined" as const);
}

/** Estado dos pedidos de uma candidatura, por quem indicou; o e-mail só sai se a pessoa aceitou. */
export async function contactsForApplication(database: unknown, companyId: string, applicationId: string) {
  const db = database as Db;
  const rows = await db
    .select({ referrerId: contactRequests.referrerId, status: contactRequests.status, email: users.email })
    .from(contactRequests)
    .innerJoin(users, eq(users.id, contactRequests.referrerId))
    .where(and(eq(contactRequests.applicationId, applicationId), eq(contactRequests.companyId, companyId)));
  return new Map(rows.map((r) => [r.referrerId, { status: r.status, email: r.status === "accepted" ? r.email : null }]));
}
