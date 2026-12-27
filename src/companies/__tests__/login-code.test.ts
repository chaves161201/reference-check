import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { MAX_ATTEMPTS, MAX_REQUESTS, checkLoginEmail, issueCode, userForEmail, verifyCode } from "../login-code";

let db: ReturnType<typeof drizzle<typeof schema>>;
beforeAll(async () => {
  const client = new PGlite();
  db = drizzle(client, { schema });
  const { apply } = await pushSchema(schema, db as never);
  await apply();
});

describe("e-mail de login da empresa", () => {
  it("aceita e-mail profissional e normaliza", () => {
    expect(checkLoginEmail("  Ana@Nubank.com.br ")).toEqual({ ok: true, email: "ana@nubank.com.br" });
  });
  it("recusa provedor gratuito e e-mail inválido", () => {
    expect(checkLoginEmail("ana@gmail.com")).toEqual({ ok: false, reason: "free_provider" });
    expect(checkLoginEmail("ana@outlook.com")).toEqual({ ok: false, reason: "free_provider" });
    expect(checkLoginEmail("ana")).toEqual({ ok: false, reason: "invalid" });
  });
});

describe("e-mail do time (ADMIN_EMAILS)", () => {
  it("admin pode entrar com e-mail pessoal, os outros não", () => {
    process.env.ADMIN_EMAILS = "dono@gmail.com, outro@x.com";
    expect(checkLoginEmail("Dono@Gmail.com")).toEqual({ ok: true, email: "dono@gmail.com" });
    expect(checkLoginEmail("alguem@gmail.com")).toEqual({ ok: false, reason: "free_provider" });
    delete process.env.ADMIN_EMAILS;
  });
});

describe("código de login", () => {
  it("código certo entra uma vez só", async () => {
    const r = await issueCode(db, "a@empresa.com.br");
    if (!r.ok) throw new Error("deveria emitir");
    expect(r.code).toMatch(/^\d{6}$/);
    expect(await verifyCode(db, "a@empresa.com.br", r.code)).toEqual({ ok: true });
    expect(await verifyCode(db, "a@empresa.com.br", r.code)).toEqual({ ok: false, reason: "expired" });
  });
  it("código errado conta tentativa e trava na quinta", async () => {
    const r = await issueCode(db, "b@empresa.com.br");
    if (!r.ok) throw new Error();
    const wrong = r.code === "000000" ? "111111" : "000000";
    for (let i = 1; i < MAX_ATTEMPTS; i++) expect(await verifyCode(db, "b@empresa.com.br", wrong)).toEqual({ ok: false, reason: "wrong" });
    expect(await verifyCode(db, "b@empresa.com.br", wrong)).toEqual({ ok: false, reason: "locked" });
    expect(await verifyCode(db, "b@empresa.com.br", r.code)).toEqual({ ok: false, reason: "locked" });
  });
  it("código vencido não vale", async () => {
    const t0 = new Date("2026-12-24T10:00:00Z");
    const r = await issueCode(db, "c@empresa.com.br", t0);
    if (!r.ok) throw new Error();
    expect(await verifyCode(db, "c@empresa.com.br", r.code, new Date("2026-12-24T10:11:00Z"))).toEqual({ ok: false, reason: "expired" });
  });
  it("só o código mais recente vale e o de outro e-mail não serve", async () => {
    const a = await issueCode(db, "d@empresa.com.br");
    const b = await issueCode(db, "d@empresa.com.br");
    if (!a.ok || !b.ok) throw new Error();
    if (a.code !== b.code) expect(await verifyCode(db, "d@empresa.com.br", a.code)).toMatchObject({ ok: false });
    const c = await issueCode(db, "e@empresa.com.br");
    if (!c.ok) throw new Error();
    expect(await verifyCode(db, "f@empresa.com.br", c.code)).toMatchObject({ ok: false });
  });
  it("limita pedidos de código por e-mail", async () => {
    for (let i = 0; i < MAX_REQUESTS; i++) expect((await issueCode(db, "g@empresa.com.br")).ok).toBe(true);
    expect(await issueCode(db, "g@empresa.com.br")).toEqual({ ok: false, reason: "too_many" });
    // passada a janela, libera de novo
    expect((await issueCode(db, "g@empresa.com.br", new Date(Date.now() + 16 * 60_000))).ok).toBe(true);
  });
});

describe("usuário do login por e-mail", () => {
  it("cria uma vez e reaproveita", async () => {
    const u1 = await userForEmail(db, "maria.silva@empresa.com.br");
    const u2 = await userForEmail(db, "maria.silva@empresa.com.br");
    expect(u1.id).toBe(u2.id);
    expect(u1.name).toBe("Maria Silva");
  });
  it("quem já tem conta com esse e-mail continua a mesma pessoa", async () => {
    const [existing] = await db.insert(schema.users).values({ name: "Carlos", email: "carlos@empresa.com.br" }).returning();
    expect((await userForEmail(db, "carlos@empresa.com.br")).id).toBe(existing.id);
  });
});
