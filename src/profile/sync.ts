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

  await db
    .update(users)
    .set({ linkedinUrl: normalizeLinkedInUrl(linkedinUrl) })
    .where(eq(users.id, userId));
  await db.delete(experiences).where(eq(experiences.userId, userId));
  if (p.experience.length) {
    await db.insert(experiences).values(
      p.experience.map((e) => ({
        userId,
        companyUrn: e.company.urn || null,
        companyName: e.company.name,
        title: e.position,
        startDate: e.startDate,
        endDate: e.endDate,
        location: e.location ?? null,
        description: e.description ?? null,
      })),
    );
  }
  if (p.photoUrl) {
    // foto enviada pela pessoa (data:) nunca é trocada pela do LinkedIn
    const [cur] = await db.select({ photo: users.photoUrl }).from(users).where(eq(users.id, userId));
    if (!cur?.photo?.startsWith("data:")) await db.update(users).set({ photoUrl: p.photoUrl }).where(eq(users.id, userId));
  }
  await db
    .update(candidateProfiles)
    .set({ headline: p.headline ?? null, syncedAt: new Date() })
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
