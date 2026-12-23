import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import * as schema from "@/db/schema";
import { createReferral } from "../create";

const body = "x".repeat(150);
const input = { relation: "Trabalhamos juntos", body };

describe("indicação com RN-001", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  async function person(name: string, exp: [string, string, string | null][]) {
    const [u] = await db.insert(schema.users).values({ name }).returning();
    if (exp.length)
      await db.insert(schema.experiences).values(
        exp.map(([urn, companyName, endDate]) => ({
          userId: u.id,
          companyUrn: urn,
          companyName,
          title: "Dev",
          endDate,
        })),
      );
    return u;
  }

  it("ex-colega que saiu pode indicar", async () => {
    const a = await person("A", [["company:1", "Nubank", "2022"], ["company:2", "Itaú", null]]);
    const b = await person("B", [["company:1", "Nubank", null]]);
    const r = await createReferral(db, a.id, b.id, input);
    expect(r.ok).toBe(true);
    const n = await db.select().from(schema.notifications);
    expect(n.some((x) => x.userId === b.id)).toBe(true);
  });

  it("quem trabalha hoje na mesma empresa é bloqueado", async () => {
    const a = await person("C", [["company:9", "Stone", null]]);
    const b = await person("D", [["company:9", "Stone", null]]);
    expect(await createReferral(db, a.id, b.id, input)).toEqual({
      ok: false,
      reason: "current_coworker",
    });
  });

  it("mesma empresa pelo nome, sem URN, também bloqueia", async () => {
    const a = await person("E", [["", "Stone ", null]]);
    const b = await person("F", [["", "stone", null]]);
    expect(await createReferral(db, a.id, b.id, input)).toMatchObject({
      reason: "current_coworker",
    });
  });

  it("vínculo incerto (perfil sem experiências) bloqueia", async () => {
    const a = await person("G", []);
    const b = await person("H", [["company:1", "Nubank", null]]);
    expect(await createReferral(db, a.id, b.id, input)).toEqual({
      ok: false,
      reason: "ambiguous_company",
    });
  });

  it("texto curto, auto-indicação e duplicada", async () => {
    const a = await person("I", [["company:1", "A", "2020"]]);
    const b = await person("J", [["company:2", "B", null]]);
    expect(await createReferral(db, a.id, b.id, { ...input, body: "curto" })).toMatchObject({ reason: "text_too_short" });
    expect(await createReferral(db, a.id, a.id, input)).toMatchObject({ reason: "self" });
    expect((await createReferral(db, a.id, b.id, input)).ok).toBe(true);
    expect(await createReferral(db, a.id, b.id, input)).toMatchObject({ reason: "duplicate" });
  });
});

import { respondToReferral } from "../respond";

describe("aceite da indicação", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  async function pair() {
    const [a, b] = await db.insert(schema.users).values([{ name: "A" }, { name: "B" }]).returning();
    const [r] = await db
      .insert(schema.referrals)
      .values({ referrerId: a.id, refereeId: b.id, relation: "r", body: "b", expiresAt: new Date(Date.now() + 1e6) })
      .returning();
    return { a, b, r };
  }

  it("aceita, avisa quem indicou e não aceita duas vezes", async () => {
    const { a, b, r } = await pair();
    expect(await respondToReferral(db, b.id, r.id, true, async () => 80)).toBe("ok");
    const [scored] = await db.select().from(schema.referrals).where(eq(schema.referrals.id, r.id));
    expect(scored.textScore).toBe(80);
    expect(scored.score).toBe(Math.round(scored.credibilityScore! * 0.7 + 80 * 0.3));
    expect(scored.rubricVersion).not.toBeNull();
    const n = await db.select().from(schema.notifications);
    expect(n.some((x) => x.userId === a.id && x.type === "referral_accepted")).toBe(true);
    expect(await respondToReferral(db, b.id, r.id, false)).toBe("already_answered");
  });

  it("indicação antiga, mesmo marcada como expirada, ainda pode ser aceita (sem prazo)", async () => {
    const { b, r } = await pair();
    await db.update(schema.referrals).set({ status: "expired", expiresAt: new Date(Date.now() - 1000) }).where(eq(schema.referrals.id, r.id));
    expect(await respondToReferral(db, b.id, r.id, true, async () => 70)).toBe("ok");
  });

  it("só o indicado responde", async () => {
    const { a, r } = await pair();
    expect(await respondToReferral(db, a.id, r.id, true)).toBe("not_found");
  });
});
