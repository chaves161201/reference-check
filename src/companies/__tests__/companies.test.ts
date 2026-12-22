import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { checkWorkEmail, cnpjIsValid, legalNameMatches } from "../verify";
import { registerCompany } from "../register";

describe("verificações", () => {
  it("valida CNPJ pelos dígitos", () => {
    expect(cnpjIsValid("18.236.120/0001-58")).toBe(true);
    expect(cnpjIsValid("11.222.333/0001-81")).toBe(true);
    expect(cnpjIsValid("11.222.333/0001-82")).toBe(false);
    expect(cnpjIsValid("11111111111111")).toBe(false);
  });
  it("e-mail profissional do domínio do site", () => {
    expect(checkWorkEmail("ana@nubank.com.br", "https://www.nubank.com.br")).toBe("ok");
    expect(checkWorkEmail("ana@gmail.com", "nubank.com.br")).toBe("free_provider");
    expect(checkWorkEmail("ana@outra.com", "nubank.com.br")).toBe("domain_mismatch");
    expect(checkWorkEmail("ana", "nubank.com.br")).toBe("invalid");
  });
  it("razão social precisa citar o nome", () => {
    expect(legalNameMatches("QUINTOANDAR SERVICOS LTDA", "QuintoAndar")).toBe(true);
    expect(legalNameMatches("NU PAGAMENTOS S.A.", "QuintoAndar")).toBe(false);
    expect(legalNameMatches("QUINTO ANDAR SERVICOS LTDA", "Quinto Andar")).toBe(true);
    expect(legalNameMatches("NU PAGAMENTOS S.A.", "Nubank", ["Nu Pagamentos"])).toBe(true);
  });
});

describe("cadastro da empresa", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);
  const input = { name: "Nubank", slug: "nubank", site: "nubank.com.br", email: "ana@nubank.com.br", cnpj: "18.236.120/0001-58" };
  const ativa = async () => ({ legalName: "NU PAGAMENTOS S.A.", status: "ATIVA" });

  it("cria pendente, dono como membro", async () => {
    const [u] = await db.insert(schema.users).values({ name: "Ana" }).returning();
    const r = await registerCompany(db, u.id, input, ativa, ["Nu Pagamentos"]);
    expect(r.ok).toBe(true);
    const [c] = await db.select().from(schema.companies);
    expect(c.status).toBe("pending");
    const [m] = await db.select().from(schema.companyMembers);
    expect(m.role).toBe("owner");
  });
  it("Receita fora do ar não trava: entra como não verificada pra revisão manual", async () => {
    const [u] = await db.insert(schema.users).values({ name: "Z" }).returning();
    const r = await registerCompany(db, u.id, { ...input, slug: "fora-do-ar" }, async () => "unavailable");
    expect(r.ok).toBe(true);
    const [c] = await db.select().from(schema.companies).where((await import("drizzle-orm")).eq(schema.companies.slug, "fora-do-ar"));
    expect(c.receitaStatus).toBe("NAO_VERIFICADO");
  });
  it("recusa Gmail, CNPJ baixado, nome diferente e slug repetido", async () => {
    const [u] = await db.insert(schema.users).values({ name: "B" }).returning();
    expect(await registerCompany(db, u.id, { ...input, email: "b@gmail.com" }, ativa)).toMatchObject({ reason: "email_free_provider" });
    expect(await registerCompany(db, u.id, { ...input, slug: "x" }, async () => ({ legalName: "NU PAGAMENTOS", status: "BAIXADA" }), ["Nu Pagamentos"])).toMatchObject({ reason: "cnpj_inactive" });
    expect(await registerCompany(db, u.id, { ...input, slug: "y", name: "QuintoAndar" }, ativa)).toMatchObject({ reason: "cnpj_name_mismatch" });
    expect(await registerCompany(db, u.id, input, ativa, ["Nu Pagamentos"])).toMatchObject({ reason: "slug_taken" });
    expect(await registerCompany(db, u.id, { ...input, slug: "z" }, async () => null, ["Nu Pagamentos"])).toMatchObject({ reason: "cnpj_not_found" });
  });
});
