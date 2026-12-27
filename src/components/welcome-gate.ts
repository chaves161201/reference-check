import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

/** Primeiro acesso: manda quem ainda não conectou o LinkedIn pra tela de boas-vindas (a pessoa pode pular). */
export async function welcomeGate(userId: string, next: string) {
  const [me] = await db().select({ linkedinUrl: users.linkedinUrl, email: users.email }).from(users).where(eq(users.id, userId));
  if (!me || me.linkedinUrl) return;
  if ((await cookies()).get("tw_skip_welcome")) return;
  redirect(`/boas-vindas?next=${encodeURIComponent(next)}`);
}
