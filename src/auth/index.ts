import NextAuth from "next-auth";
import LinkedIn from "next-auth/providers/linkedin";
import Credentials from "next-auth/providers/credentials";
import { checkLoginEmail, userForEmail, verifyCode } from "@/companies/login-code";
import { db } from "@/db";
import { upsertLinkedInUser } from "./upsert-user";

/**
 * Login do candidato: Sign In with LinkedIn (OpenID Connect).
 * Variáveis: AUTH_SECRET, AUTH_LINKEDIN_ID, AUTH_LINKEDIN_SECRET.
 * Experiência e empresa atual não vêm daqui, vêm do HDW na sincronização do perfil.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    LinkedIn,
    // Login da empresa: e-mail profissional + código de 6 dígitos enviado por e-mail.
    Credentials({
      id: "empresa-codigo",
      credentials: { email: {}, code: {} },
      async authorize(c) {
        const mail = checkLoginEmail(String(c?.email ?? ""));
        if (!mail.ok) return null;
        const v = await verifyCode(db() as never, mail.email, String(c?.code ?? ""));
        if (!v.ok) return null;
        const u = await userForEmail(db() as never, mail.email);
        return { id: u.id, name: u.name, email: u.email };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/entrar" },
  callbacks: {
    async jwt({ token, profile, user }) {
      if (user?.id && !profile?.sub) token.uid = user.id;
      if (profile?.sub) {
        const user = await upsertLinkedInUser(db() as never, {
          sub: String(profile.sub),
          name: String(profile.name ?? "Sem nome"),
          email: profile.email ?? null,
          picture: (profile.picture as string | undefined) ?? null,
        });
        token.uid = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (token.uid) (session.user as { id?: string }).id = String(token.uid);
      return session;
    },
  },
});
