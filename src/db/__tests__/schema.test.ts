import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "../schema";

describe("schema do banco", () => {
  const client = new PGlite();
  const db = drizzle(client, { schema });

  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  it("cria usuário, empresa e indicação do perfil", async () => {
    const [a, b] = await db
      .insert(schema.users)
      .values([
        { name: "Carolina", linkedinUrl: "linkedin.com/in/carol" },
        { name: "Arthur", linkedinUrl: "linkedin.com/in/arthur" },
      ])
      .returning();
    const [r] = await db
      .insert(schema.referrals)
      .values({
        referrerId: a.id,
        refereeId: b.id,
        relation: "Trabalhamos juntos",
        body: "Texto da indicação",
      })
      .returning();
    expect(r.status).toBe("pending_acceptance");
    expect(r.resends).toBe(0);
  });

  it("não aceita a mesma pessoa indicando duas vezes", async () => {
    const [a, b] = await db
      .insert(schema.users)
      .values([{ name: "X" }, { name: "Y" }])
      .returning();
    const v = { referrerId: a.id, refereeId: b.id, relation: "r", body: "b" };
    await db.insert(schema.referrals).values(v);
    await expect(db.insert(schema.referrals).values(v)).rejects.toThrow();
  });

  it("empresa nova começa pendente, no plano gratuito", async () => {
    const [c] = await db
      .insert(schema.companies)
      .values({ name: "Nubank", slug: "nubank" })
      .returning();
    expect(c.status).toBe("pending");
    expect(c.plan).toBe("free");
  });
});
