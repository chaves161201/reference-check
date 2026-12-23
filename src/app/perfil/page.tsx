import { cleanLinks } from "@/profile/links";
import { hdwEnabled, manualProfile, readCompany } from "@/profile/manual";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { candidateProfiles, experiences, users } from "@/db/schema";
import { PerfilView } from "@/components/perfil/perfil-view";
import { chooseSlot } from "@/jobs/interview";
import { hdwProfileToCandidateProfile } from "@/lib/discovery";
import { fetchProfileExact } from "@/lib/hdw-client";
import { validateLinkedInUrl } from "@/lib/validation";
import { syncProfile } from "@/profile/sync";
import { blockCompanyByName, getPreferences, savePreferences, unblockCompany } from "@/profile/preferences";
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

  async function editRole(form: FormData) {
    "use server";
    const ids = form.getAll("id").map(String);
    const titles = form.getAll("title").map((t) => String(t).trim().slice(0, 120));
    for (let i = 0; i < ids.length; i++) {
      if (!titles[i]) continue;
      await db()
        .update(experiences)
        .set({ title: titles[i], edited: true })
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

  async function choose(form: FormData) {
    "use server";
    await chooseSlot(db(), userId!, String(form.get("offer")), new Date(String(form.get("slot"))));
    revalidatePath("/perfil");
  }

  async function savePrefs(form: FormData) {
    "use server";
    await savePreferences(db(), userId!, {
      workModels: form.getAll("modelo").map(String),
      countries: form.getAll("pais").map(String),
      interestRoles: String(form.get("cargos") ?? "").split(","),
      salaryExpectation: Number(form.get("salario")) || null,
    });
    revalidatePath("/perfil");
  }
  async function block(form: FormData) {
    "use server";
    if (form.get("op") === "unblock") await unblockCompany(db(), userId!, String(form.get("id")));
    else if (String(form.get("name") ?? "").trim()) await blockCompanyByName(db(), userId!, String(form.get("name")));
    revalidatePath("/perfil");
  }
  async function sync(form: FormData) {
    "use server";
    const typed = String(form.get("url") ?? "").trim();
    const url = typed ? (typed.startsWith("http") ? typed : `https://${typed}`) : data!.linkedinUrl ? `https://${data!.linkedinUrl}` : "";
    if (!validateLinkedInUrl(url).valid) return;
    try {
      await syncProfile(db(), userId!, url, async (u) => hdwProfileToCandidateProfile(await fetchProfileExact(u)));
    } catch {
      // HDW fora do ar: mantém os dados atuais
    }
    revalidatePath("/perfil");
  }
  async function declare(form: FormData) {
    "use server";
    const typed = String(form.get("url") ?? "").trim();
    const url = typed ? (typed.startsWith("http") ? typed : `https://${typed}`) : data!.linkedinUrl ? `https://${data!.linkedinUrl}` : "";
    if (!validateLinkedInUrl(url).valid) return;
    const company = readCompany(form);
    if (company === undefined) return;
    await syncProfile(db(), userId!, url, async (u) => manualProfile(u, data!.name, company));
    revalidatePath("/perfil");
  }
  const prefs = await getPreferences(db(), userId);

  return <PerfilView data={data} tab={aba ?? "resumo"} respondAction={respond} chooseAction={choose} prefs={prefs} prefsAction={savePrefs} blockAction={block} photoAction={photo} roleAction={editRole} linksAction={saveLinks} syncAction={hdwEnabled() ? sync : undefined} manualAction={hdwEnabled() ? undefined : declare} />;
}

export default function Perfil(props: { searchParams: Promise<{ aba?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
