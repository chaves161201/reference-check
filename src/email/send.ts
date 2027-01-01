/**
 * E-mail transacional via Resend. Sem RESEND_API_KEY não envia (retorna "skipped"),
 * pra o app funcionar em desenvolvimento e antes da chave existir.
 * Remetente: EMAIL_FROM (ex.: "Trust Work <ola@seudominio.com>").
 */
export type SendResult = "sent" | "skipped" | "failed";

export async function sendEmail(to: string, subject: string, html: string): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return "skipped";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "Trust Work <onboarding@resend.dev>",
        to,
        subject,
        html,
      }),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function referralInviteEmail(referrerName: string, refereeName: string, url: string) {
  return {
    subject: `${referrerName} te indicou no Trust Work`,
    html: `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:auto;color:#15191e">
<h2 style="font-weight:500">${esc(referrerName)} te indicou</h2>
<p>Oi, ${esc(refereeName)}. ${esc(referrerName)} escreveu uma indicação pro seu perfil no Trust Work. Só depois de você aceitar ela aparece no seu perfil.</p>
<p><b>O que é o Trust Work:</b> uma plataforma onde ex-colegas indicam o trabalho uns dos outros, e as empresas só recebem candidatos indicados. Aceitar leva 1 minuto.</p>
<p><a href="${esc(url)}" style="background:#ff3d00;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none">Ver indicação</a></p>
<p style="color:#8b8d98;font-size:13px">Você recebeu esse e-mail porque alguém indicou você. Se não quiser, é só ignorar.</p></div>`,
  };
}

const APP = () => process.env.APP_URL ?? "https://trustworkoficial.vercel.app";

/** Texto curto do WhatsApp pra quem foi procurado (pedido de indicação). */
export function requestWhatsappText(_requesterName: string, targetName: string) {
  const first = targetName.split(" ")[0];
  return `Oi, ${first}! Comecei a usar o Trust Work pra construir minha reputação profissional. É um lugar onde ex-colegas fazem indicações e as empresas contratam a partir delas.

Pedi uma indicação sua: você entra com o LinkedIn e faz a indicação dentro do sistema, leva uns 2 minutos. Você topa?

Segue o link: ${APP()}/entrar?next=/indicar`;
}

/** Texto curto do WhatsApp pra quem acabou de ser indicado. */
export function referralWhatsappText(referrerName: string, refereeName: string, link?: string, jobs: string[] = []) {
  const first = refereeName.split(" ")[0];
  return [
    `Oi, ${first}! Escrevi uma indicação sua no Trust Work.`,
    "",
    "• Ex-colegas indicam o trabalho uns dos outros",
    "",
    "• As empresas contratam a partir dessas indicações",
    "",
    "• A minha só aparece no seu perfil se você aceitar",
    "",
    ...(jobs.length ? [`• Pensei em você pra: ${jobs.join(", ")}`, ""] : []),
    `Leva 1 minuto: ${link ?? `${APP()}/entrar?next=/perfil`}`,
  ].join("\n");
}

export function requestEmail(requesterName: string, targetName: string, url: string) {
  const first = esc(targetName.split(" ")[0]);
  return {
    subject: `${requesterName} pediu uma indicação sua (leva 2 min)`,
    html: `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:auto;color:#15191e">
<h2 style="font-weight:500">${esc(requesterName)} quer uma indicação sua</h2>
<p>Oi, ${first}. ${esc(requesterName)} está se candidatando a vagas pelo Trust Work e pediu que você fale do trabalho dele(a).</p>
<p><b>Como funciona:</b> no Trust Work, as empresas só recebem candidatos indicados por quem já trabalhou com eles. Você entra com o LinkedIn, escreve algumas linhas e pronto. Leva uns 2 minutos, e você decide se quer indicar.</p>
<p><a href="${esc(url)}" style="background:#ff3d00;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none">Ver pedido</a></p>
<p style="color:#8b8d98;font-size:13px">Você recebeu esse e-mail porque ${esc(requesterName)} indicou o seu contato. Se não quiser, é só ignorar.</p></div>`,
  };
}

export function loginCodeEmail(code: string, minutes: number) {
  return {
    subject: `Seu código do Trust Work: ${code}`,
    html: `<div style="font-family:Inter,Arial,sans-serif;max-width:480px;margin:auto;color:#15191e">
<h2 style="font-weight:500">Seu código de acesso</h2>
<p>Use este código pra entrar no painel da sua empresa no Trust Work:</p>
<p style="font-size:32px;letter-spacing:8px;font-weight:600;margin:16px 0">${esc(code)}</p>
<p>Ele vale por ${minutes} minutos e só funciona uma vez.</p>
<p style="color:#8b8d98;font-size:13px">Se não foi você, é só ignorar este e-mail. Ninguém entra sem o código.</p></div>`,
  };
}

export function isEmail(s: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.trim());
}
