import { signIn } from "@/auth";

function safeNext(n: string | null) {
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/vagas";
}

// Início do login do LinkedIn por uma rota comum (GET). Assim o cookie de segurança
// do login (state) é gravado junto do redirecionamento pro LinkedIn, sem depender de server action.
export async function GET(req: Request) {
  const next = safeNext(new URL(req.url).searchParams.get("next"));
  return signIn("linkedin", { redirectTo: next });
}
