import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { myCompany } from "./access";

/** Garante login e empresa. Devolve usuário, empresa e papel na equipe. */
export async function requireCompany(path: string) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect(`/empresa/entrar?next=${encodeURIComponent(path)}`);
  const mine = await myCompany(db(), userId);
  if (!mine) redirect("/empresa/cadastro");
  return { userId, company: mine.company, role: mine.role };
}

export const canManage = (role: string) => role === "owner" || role === "admin";
