import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { feedFor, toggleFollow, toggleSaved } from "../feed-user";

describe("feed do candidato", () => {
  const db = drizzle(new PGlite(), { schema });
  let me = "", other = "", third = "";
  const jobId: Record<string, string> = {};
  let nu = "";
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    [{ id: me }, { id: other }, { id: third }] = await db.insert(schema.users).values([{ name: "Eu" }, { name: "Outro" }, { name: "Terceiro" }]).returning();
    const [a] = await db.insert(schema.companies).values({ name: "Nubank", slug: "nu", status: "approved" }).returning();
    const [b] = await db.insert(schema.companies).values({ name: "Stone", slug: "st", status: "approved" }).returning();
    nu = a.id;
    const js = await db.insert(schema.jobs).values([
      { companyId: a.id, title: "Backend NU", role: "Backend Sênior", status: "open" },
      { companyId: b.id, title: "Design ST", role: "Product Designer", status: "open" },
    ]).returning();
    jobId.nu = js[0].id; jobId.st = js[1].id;
    await db.insert(schema.referrals).values([
      { referrerId: me, refereeId: other, relation: "r", body: "b" },
      { referrerId: other, refereeId: me, relation: "r", body: "b" },
      { referrerId: other, refereeId: third, relation: "r", body: "de terceiros" },
    ]);
  }, 60000);

  it("sem seguir nada mostra todas; seguindo empresa filtra", async () => {
    expect((await feedFor(db, me, "tudo")).items).toHaveLength(2);
    await toggleFollow(db, me, "company", nu);
    const r = await feedFor(db, me, "tudo");
    expect(r.kind === "jobs" && r.items.map((i) => i.title)).toEqual(["Backend NU"]);
  });
  it("seguir de novo desfaz", async () => {
    expect(await toggleFollow(db, me, "role", "Product Designer")).toBe(true);
    expect(await toggleFollow(db, me, "role", "Product Designer")).toBe(false);
  });
  it("salvar e ver na aba Salvas", async () => {
    expect(await toggleSaved(db, me, jobId.st)).toBe(true);
    const r = await feedFor(db, me, "salvas");
    expect(r.kind === "jobs" && r.items.map((i) => i.title)).toEqual(["Design ST"]);
    expect(await toggleSaved(db, me, jobId.st)).toBe(false);
  });
  it("indicações: só as minhas, nunca de terceiros", async () => {
    const r = await feedFor(db, me, "ind");
    expect(r.kind === "ind" && r.items).toHaveLength(2);
    expect(r.kind === "ind" && r.items.some((i) => i.body === "de terceiros")).toBe(false);
  });
  it("filtra por cargo", async () => {
    const r = await feedFor(db, third, "tudo", { roles: ["Product Designer"] });
    expect(r.kind === "jobs" && r.items.map((i) => i.title)).toEqual(["Design ST"]);
  });
});
