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
<p>Oi, ${esc(refereeName)}. ${esc(referrerName)} escreveu uma indicação pro seu perfil no Trust Work. Você tem 7 dias pra aceitar. Só depois de aceitar ela aparece no seu perfil.</p>
<p><a href="${esc(url)}" style="background:#ff3d00;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none">Ver indicação</a></p>
<p style="color:#8b8d98;font-size:13px">Você recebeu esse e-mail porque alguém indicou você. Se não quiser, é só ignorar.</p></div>`,
  };
}

export function requestEmail(requesterName: string, targetName: string, url: string) {
  return {
    subject: `${requesterName} pediu uma indicação sua no Trust Work`,
    html: `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:auto;color:#15191e">
<h2 style="font-weight:500">${esc(requesterName)} quer uma indicação sua</h2>
<p>Oi, ${esc(targetName)}. ${esc(requesterName)} pediu pra você indicar o trabalho dele(a) no Trust Work. Você decide se indica, e tem 7 dias.</p>
<p><a href="${esc(url)}" style="background:#ff3d00;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none">Ver pedido</a></p></div>`,
  };
}

export function isEmail(s: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.trim());
}
