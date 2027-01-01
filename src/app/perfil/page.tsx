import { respondContact } from "@/companies/contact";
import { cleanLinks } from "@/profile/links";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { welcomeGate } from "@/components/welcome-gate";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { candidateProfiles, experiences, users } from "@/db/schema";
import { PerfilView } from "@/components/perfil/perfil-view";
import { chooseSlot } from "@/jobs/interview";
import { respondToReferral } from "@/referrals/respond";
import { getProfileData } from "@/profile/queries";

export const metadata = { title: "Meu perfil | Trust Work" };

async function Inner({ searchParams }: { searchParams: Promise<{ aba?: string; rel?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar");
  await welcomeGate(userId, "/perfil");
  const data = await getProfileData(db(), userId);
  if (!data) redirect("/entrar");
  const { aba, rel } = await searchParams;

  async function editRole(form: FormData) {
    "use server";
    const ids = form.getAll("id").map(String);
    const titles = form.getAll("title").map((t) => String(t).trim().slice(0, 120));
    const texts = form.getAll("description").map((t) => String(t).trim().slice(0, 2000));
    for (let i = 0; i < ids.length; i++) {
      if (!titles[i]) continue;
      await db()
        .update(experiences)
        .set({ title: titles[i], description: texts[i] || null, edited: true })
        .where(and(eq(experiences.id, ids[i]), eq(experiences.userId, userId!)));
    }
    revalidatePath("/perfil");
  }
  async function saveLinks(form: FormData) {
    "use server";
    const links = cleanLinks(form.getAll("kind").map(String), form.getAll("url").map(String));
    await db().update(candidateProfiles).set({ links }).where(eq(candidateProfiles.userId, userId!));
    revalidatePath("/perfil");
  }

  async function photo(form: FormData) {
    "use server";
    if (form.get("op") === "remove") {
      await db().update(users).set({ photoUrl: null }).where(eq(users.id, userId!));
      revalidatePath("/perfil");
      return;
    }
    const f = form.get("file");
    if (!(f instanceof File) || f.size === 0) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size > 300_000) return;
    const url = `data:${f.type};base64,${Buffer.from(await f.arrayBuffer()).toString("base64")}`;
    await db().update(users).set({ photoUrl: url }).where(eq(users.id, userId!));
    revalidatePath("/perfil");
  }

  async function respond(form: FormData) {
    "use server";
    await respondToReferral(db(), userId!, String(form.get("id")), form.get("accept") === "1");
    revalidatePath("/perfil");
  }

  async function contato(form: FormData) {
    "use server";
    await respondContact(db(), String(form.get("id")), userId!, form.get("accept") === "1");
    revalidatePath("/perfil");
  }

  async function choose(form: FormData) {
    "use server";
    await chooseSlot(db(), userId!, String(form.get("offer")), new Date(String(form.get("slot"))));
    revalidatePath("/perfil");
  }

  return <PerfilView data={data} tab={aba ?? "resumo"} rel={rel} respondAction={respond} chooseAction={choose} photoAction={photo} roleAction={editRole} linksAction={saveLinks} contactAction={contato} />;
}

export default function Perfil(props: { searchParams: Promise<{ aba?: string; rel?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
