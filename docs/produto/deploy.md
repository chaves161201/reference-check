# Deploy

- Produção: https://trustworkoficial.vercel.app (Vercel, projeto `trustworkoficial`), publicada a partir da branch `claude/project-thread-imitke`.
- Banco: Supabase (tabelas criadas com `drizzle/*.sql`).
- Variáveis: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_LINKEDIN_ID`, `AUTH_LINKEDIN_SECRET`, `ADMIN_EMAILS` (ver `.env.example`).
- Login LinkedIn: redirect `https://trustworkoficial.vercel.app/api/auth/callback/linkedin`.
