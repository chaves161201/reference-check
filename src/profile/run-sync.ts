import { hdwProfileToCandidateProfile } from "@/lib/discovery";
import { fetchProfileExact } from "@/lib/hdw-client";
import { validateLinkedInUrl } from "@/lib/validation";
import { db } from "@/db";
import { hdwEnabled, manualProfile, readCompany } from "./manual";
import { syncProfile } from "./sync";

/**
 * Sincroniza o perfil a partir do formulário (usado no primeiro acesso e nas configurações).
 * Com HDW ligado, importa do LinkedIn; sem ele, usa o que a pessoa declarou.
 */
export async function syncFromForm(userId: string, form: FormData, current: { linkedinUrl: string | null; name: string }): Promise<"ok" | "invalid" | "failed"> {
  const typed = String(form.get("url") ?? "").trim();
  const url = typed ? (typed.startsWith("http") ? typed : `https://${typed}`) : current.linkedinUrl ? `https://${current.linkedinUrl}` : "";
  if (!validateLinkedInUrl(url).valid) return "invalid";
  try {
    if (hdwEnabled()) {
      await syncProfile(db(), userId, url, async (u) => hdwProfileToCandidateProfile(await fetchProfileExact(u)));
    } else {
      const company = readCompany(form);
      if (company === undefined) return "invalid";
      await syncProfile(db(), userId, url, async (u) => manualProfile(u, current.name, company));
    }
    return "ok";
  } catch {
    return "failed";
  }
}
