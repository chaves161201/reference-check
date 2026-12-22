import { Suspense } from "react";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { candidateProfiles } from "@/db/schema";
import { PerfilView } from "@/components/perfil/perfil-view";
import { chooseSlot } from "@/jobs/interview";
import { respondToReferral } from "@/referrals/respond";
import { getProfileData } from "@/profile/queries";

export const metadata = { title: "Meu perfil | Trust Work" };

async function Inner({ searchParams }: { searchParams: Promise<{ aba?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar");
  const data = await getProfileData(db(), userId);
  if (!data) redirect("/entrar");
  const { aba } = await searchParams;

  async function saveStatus(form: FormData) {
    "use server";
    const s = String(form.get("status"));
    if (!["closed", "open", "looking"].includes(s)) return;
    await db()
      .update(candidateProfiles)
      .set({ status: s as "closed" | "open" | "looking" })
      .where(eq(candidateProfiles.userId, userId!));
    revalidatePath("/perfil");
  }

  async function respond(form: FormData) {
    "use server";
    await respondToReferral(db(), userId!, String(form.get("id")), form.get("accept") === "1");
    revalidatePath("/perfil");
  }

  async function choose(form: FormData) {
    "use server";
    await chooseSlot(db(), userId!, String(form.get("offer")), new Date(String(form.get("slot"))));
    revalidatePath("/perfil");
  }

  return <PerfilView data={data} tab={aba ?? "resumo"} statusAction={saveStatus} respondAction={respond} chooseAction={choose} />;
}

export default function Perfil(props: { searchParams: Promise<{ aba?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
