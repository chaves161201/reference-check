import NextAuth from "next-auth";
import LinkedIn from "next-auth/providers/linkedin";
import { db } from "@/db";
import { upsertLinkedInUser } from "./upsert-user";

/**
 * Login do candidato: Sign In with LinkedIn (OpenID Connect).
 * Variáveis: AUTH_SECRET, AUTH_LINKEDIN_ID, AUTH_LINKEDIN_SECRET.
 * Experiência e empresa atual não vêm daqui, vêm do HDW na sincronização do perfil.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [LinkedIn],
  session: { strategy: "jwt" },
  pages: { signIn: "/entrar" },
  callbacks: {
    async jwt({ token, profile }) {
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
