import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

/**
 * Quem entrou pelo LinkedIn precisa sincronizar o perfil antes de usar a plataforma.
 * Sem o link e as experiências não dá pra saber em quais vagas as indicações valem.
 * Contas de empresa (login por e-mail) não passam por aqui.
 */
export async function welcomeGate(userId: string, next: string) {
  const [me] = await db().select({ linkedinUrl: users.linkedinUrl, linkedinUrn: users.linkedinUrn }).from(users).where(eq(users.id, userId));
  if (!me || !me.linkedinUrn || me.linkedinUrl) return;
  redirect(`/boas-vindas?next=${encodeURIComponent(next)}`);
}
