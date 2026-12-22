import { signIn } from "@/auth";

export const metadata = { title: "Entrar | Trust Work" };

export default function Entrar() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6">
      <h1 className="text-3xl font-medium tracking-tight">Entrar</h1>
      <p className="text-sm text-stone-600">
        Usamos o LinkedIn só pra confirmar quem você é. Ao entrar, você aceita
        que a gente leia seu perfil público pra validar suas indicações.
      </p>
      <form
        action={async () => {
          "use server";
          await signIn("linkedin", { redirectTo: "/" });
        }}
      >
        <button
          type="submit"
          className="h-12 w-full rounded-[10px] bg-[#ff3d00] text-white hover:bg-[#ff6b18]"
        >
          Entrar com LinkedIn
        </button>
      </form>
    </main>
  );
}
