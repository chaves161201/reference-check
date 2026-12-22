import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { candidateProfiles, users } from "@/db/schema";
import { normalizeLinkedInUrl } from "@/profile/normalize";
import { syncProfile, type ProfileFetcher } from "@/profile/sync";

type Db = NodePgDatabase<Record<string, unknown>>;

/**
 * Acha o indicado pelo link do LinkedIn. Se ainda não tem conta, cria um
 * usuário sem login (só nome e experiências) pra RN-001 poder ser checada.
 * Ele vira usuário de verdade quando entrar pelo LinkedIn e aceitar.
 */
export async function findOrCreateReferee(
  database: unknown,
  linkedinUrl: string,
  fetchProfile: ProfileFetcher,
): Promise<{ id: string; name: string; isNew: boolean }> {
  const db = database as Db;
  const url = normalizeLinkedInUrl(linkedinUrl);
  const [found] = await db.select().from(users).where(eq(users.linkedinUrl, url));
  if (found) return { id: found.id, name: found.name, isNew: false };

  const p = await fetchProfile(linkedinUrl);
  const [u] = await db
    .insert(users)
    .values({ name: p.name || "Sem nome", linkedinUrl: url })
    .returning();
  await db.insert(candidateProfiles).values({ userId: u.id });
  await syncProfile(db, u.id, linkedinUrl, async () => p);
  return { id: u.id, name: u.name, isNew: true };
}
