import { and, eq, inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import {
  blockedCompanies,
  candidateProfiles,
  companies,
  experiences,
  users,
} from "@/db/schema";
import type { CandidateProfile } from "@/lib/linkedin-types";
import { claimShadowUser } from "./claim";
import { normalizeLinkedInUrl } from "./normalize";

type Db = NodePgDatabase<Record<string, unknown>>;
export type ProfileFetcher = (linkedinUrl: string) => Promise<CandidateProfile>;

export interface SyncResult {
  imported: number;
  currentCompanyName: string | null;
  autoBlocked: number;
}

/**
 * Sincroniza o perfil com o LinkedIn (via HDW).
 * Reimporta as experiências e bloqueia automaticamente a empresa atual
 * quando ela já existe na plataforma. Essa é a base da RN-001.
 */
export async function syncProfile(
  database: unknown,
  userId: string,
  linkedinUrl: string,
  fetchProfile: ProfileFetcher,
): Promise<SyncResult> {
  const db = database as Db;
  const p = await fetchProfile(linkedinUrl);

  const normalized = normalizeLinkedInUrl(linkedinUrl);
  // indicações e pedidos feitos antes da pessoa ter conta passam pra ela
  await claimShadowUser(db, userId, normalized);
  await db.update(users).set({ linkedinUrl: normalized }).where(eq(users.id, userId));
  // cargos que a pessoa editou à mão sobrevivem à sincronização (chave: empresa + início)
  const keep = await db.select().from(experiences).where(and(eq(experiences.userId, userId), eq(experiences.edited, true)));
  const keyOf = (company: string, start: string | null) => `${company.trim().toLowerCase()}|${start ?? ""}`;
  const edited = new Map(keep.map((e) => [keyOf(e.companyName, e.startDate), { title: e.title, description: e.description }]));
  await db.delete(experiences).where(eq(experiences.userId, userId));
  if (p.experience.length) {
    await db.insert(experiences).values(
      p.experience.map((e) => ({
        userId,
        companyUrn: e.company.urn || null,
        companyName: e.company.name,
        title: edited.get(keyOf(e.company.name, e.startDate))?.title ?? e.position,
        edited: edited.has(keyOf(e.company.name, e.startDate)),
        startDate: e.startDate,
        endDate: e.endDate,
        location: e.location ?? null,
        description: edited.has(keyOf(e.company.name, e.startDate)) ? edited.get(keyOf(e.company.name, e.startDate))!.description : (e.description ?? null),
      })),
    );
  }
  if (p.photoUrl) {
    // foto enviada pela pessoa (data:) nunca é trocada pela do LinkedIn
    const [cur] = await db.select({ photo: users.photoUrl }).from(users).where(eq(users.id, userId));
    if (!cur?.photo?.startsWith("data:")) await db.update(users).set({ photoUrl: p.photoUrl }).where(eq(users.id, userId));
  }
  const [prof] = await db.select({ he: candidateProfiles.headlineEdited }).from(candidateProfiles).where(eq(candidateProfiles.userId, userId));
  await db
    .update(candidateProfiles)
    .set(prof?.he ? { syncedAt: new Date() } : { headline: p.headline ?? null, syncedAt: new Date() })
    .where(eq(candidateProfiles.userId, userId));

  // limpa bloqueios automáticos antigos e refaz com a empresa atual
  const old = await db
    .select({ id: blockedCompanies.id })
    .from(blockedCompanies)
    .where(
      and(eq(blockedCompanies.userId, userId), eq(blockedCompanies.origin, "auto")),
    );
  if (old.length) {
    await db.delete(blockedCompanies).where(
      inArray(
        blockedCompanies.id,
        old.map((o) => o.id),
      ),
    );
  }

  let autoBlocked = 0;
  const cur = p.currentCompany;
  if (cur?.urn) {
    const [co] = await db
      .select({ id: companies.id })
      .from(companies)
      .where(eq(companies.linkedinUrn, cur.urn))
      .limit(1);
    if (co) {
      await db
        .insert(blockedCompanies)
        .values({ userId, companyId: co.id, origin: "auto" })
        .onConflictDoNothing();
      autoBlocked = 1;
    }
  }
  return {
    imported: p.experience.length,
    currentCompanyName: cur?.name ?? null,
    autoBlocked,
  };
}
