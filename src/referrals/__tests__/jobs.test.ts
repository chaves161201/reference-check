import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { jobsForReferral, toggleReferralJob } from "../jobs";

describe("vagas da indicação", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  let n = 0;
  async function setup() {
    n++;
    const [a] = await db.insert(schema.users).values({ name: "Ana", email: `a${n}@x.com` }).returning();
    const [b] = await db.insert(schema.users).values({ name: "Beto", email: `b${n}@x.com` }).returning();
    const [c1] = await db.insert(schema.companies).values({ name: `Acme${n}`, slug: `acme${n}`, status: "approved" }).returning();
    const [c2] = await db.insert(schema.companies).values({ name: `Globex${n}`, slug: `globex${n}`, status: "approved" }).returning();
    const [j1] = await db.insert(schema.jobs).values({ companyId: c1.id, title: "Dev", description: "x", status: "open" }).returning();
    const [j2] = await db.insert(schema.jobs).values({ companyId: c2.id, title: "PM", description: "x", status: "open" }).returning();
    for (const u of [a, b]) await db.insert(schema.experiences).values({ userId: u.id, companyName: `Acme${n}`, title: "Dev", endDate: null });
    const [r] = await db.insert(schema.referrals).values({ referrerId: a.id, refereeId: b.id, relation: "Colegas no mesmo time", body: "x".repeat(150) }).returning();
    return { a, b, j1, j2, r };
  }

  it("tira vagas da empresa onde os dois trabalham hoje", async () => {
    const { a, j2, r } = await setup();
    const res = await jobsForReferral(db, r.id, a.id);
    expect(res!.jobs.map((j) => j.id)).toEqual([j2.id]);
  });

  it("só o autor vê e marca vagas", async () => {
    const { a, b, j2, r } = await setup();
    expect(await jobsForReferral(db, r.id, b.id)).toBeNull();
    expect(await toggleReferralJob(db, r.id, b.id, j2.id)).toBeNull();
    expect(await toggleReferralJob(db, r.id, a.id, j2.id)).toBe(true);
    expect((await jobsForReferral(db, r.id, a.id))!.picked.has(j2.id)).toBe(true);
    expect(await toggleReferralJob(db, r.id, a.id, j2.id)).toBe(false);
    expect((await jobsForReferral(db, r.id, a.id))!.picked.size).toBe(0);
  });
});
