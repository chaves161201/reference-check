import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import { candidateProfiles, users } from "@/db/schema";

type AnyDb = NodePgDatabase<Record<string, unknown>> | PgliteDatabase<Record<string, unknown>>;

export const CONSENT_VERSION = "2026-12-v1";

export interface LinkedInIdentity {
  /** `sub` do OpenID Connect do LinkedIn */
  sub: string;
  name: string;
  email?: string | null;
  picture?: string | null;
}

/**
 * Cria ou atualiza o usuário que entrou com LinkedIn.
 * O consentimento é gravado só na primeira vez. O perfil de candidato nasce fechado.
 */
export async function upsertLinkedInUser(db: AnyDb, who: LinkedInIdentity) {
  const urn = `urn:li:person:${who.sub}`;
  const d = db as NodePgDatabase<Record<string, unknown>>;
  const [found] = await d
    .select()
    .from(users)
    .where(eq(users.linkedinUrn, urn))
    .limit(1);
  if (found) {
    const [u] = await d
      .update(users)
      .set({
        name: who.name,
        photoUrl: who.picture ?? found.photoUrl,
        email: who.email ?? found.email,
      })
      .where(eq(users.id, found.id))
      .returning();
    return u;
  }
  const [u] = await d
    .insert(users)
    .values({
      name: who.name,
      email: who.email ?? null,
      photoUrl: who.picture ?? null,
      linkedinUrn: urn,
      consentAt: new Date(),
      consentVersion: CONSENT_VERSION,
    })
    .returning();
  await d.insert(candidateProfiles).values({ userId: u.id });
  return u;
}
