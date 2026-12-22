import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { createRequest } from "../request";

describe("pedir indicação", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);
  const mk = async (name: string, urn: string, end: string | null) => {
    const [u] = await db.insert(schema.users).values({ name }).returning();
    await db.insert(schema.experiences).values({ userId: u.id, companyUrn: urn, companyName: urn, title: "x", endDate: end });
    return u;
  };

  it("pede, avisa a pessoa e não duplica pedido aberto", async () => {
    const a = await mk("A", "company:1", null);
    const b = await mk("B", "company:2", null);
    const r = await createRequest(db, a.id, b.id, "Preciso de uma indicação");
    expect(r.ok).toBe(true);
    const n = await db.select().from(schema.notifications);
    expect(n.some((x) => x.userId === b.id && x.type === "referral_requested")).toBe(true);
    expect(await createRequest(db, a.id, b.id)).toEqual({ ok: false, reason: "duplicate" });
  });

  it("não pede pra quem trabalha hoje na mesma empresa", async () => {
    const a = await mk("C", "company:9", null);
    const b = await mk("D", "company:9", null);
    expect(await createRequest(db, a.id, b.id)).toEqual({ ok: false, reason: "current_coworker" });
  });
});
