import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { contactsForApplication, requestContact, respondContact } from "../contact";

describe("falar com quem indicou", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  async function setup() {
    const [cand] = await db.insert(schema.users).values({ name: "Cand", email: "c@x.com" }).returning();
    const [ind] = await db.insert(schema.users).values({ name: "Fernanda", email: "f@x.com" }).returning();
    const [boss] = await db.insert(schema.users).values({ name: "RH", email: "rh@x.com" }).returning();
    const [co] = await db.insert(schema.companies).values({ name: "Acme", slug: "acme-c", status: "approved" }).returning();
    await db.insert(schema.companyMembers).values({ companyId: co.id, userId: boss.id, role: "owner" });
    const [job] = await db.insert(schema.jobs).values({ companyId: co.id, title: "Dev", description: "x", status: "open" }).returning();
    const [ref] = await db.insert(schema.referrals).values({ referrerId: ind.id, refereeId: cand.id, relation: "Colegas no mesmo time", body: "x".repeat(150), status: "accepted" }).returning();
    const [app] = await db.insert(schema.applications).values({ jobId: job.id, candidateId: cand.id }).returning();
    await db.insert(schema.applicationReferrals).values({ applicationId: app.id, referralId: ref.id });
    return { co, ind, boss, ref, app };
  }

  it("o e-mail só aparece depois que quem indicou aceita", async () => {
    const { co, ind, boss, ref, app } = await setup();
    expect(await requestContact(db, co.id, app.id, ref.id)).toBe("ok");
    expect(await requestContact(db, co.id, app.id, ref.id)).toBe("duplicate");
    let c = (await contactsForApplication(db, co.id, app.id)).get(ind.id)!;
    expect(c.status).toBe("sent");
    expect(c.email).toBeNull();
    const [req] = await db.select().from(schema.contactRequests);
    expect(await respondContact(db, req.id, boss.id, true)).toBe("not_found");
    expect(await respondContact(db, req.id, ind.id, true)).toBe("accepted");
    c = (await contactsForApplication(db, co.id, app.id)).get(ind.id)!;
    expect(c.email).toBe("f@x.com");
    const notes = await db.select().from(schema.notifications).where(eq(schema.notifications.userId, boss.id));
    expect(notes.some((n) => n.type === "contact_accepted")).toBe(true);
  });

  it("empresa não pede contato de indicação de outra vaga", async () => {
    const [other] = await db.insert(schema.companies).values({ name: "Other", slug: "other-c", status: "approved" }).returning();
    const all = await db.select().from(schema.applications);
    const refs = await db.select().from(schema.referrals);
    expect(await requestContact(db, other.id, all[0].id, refs[0].id)).toBe("not_found");
  });
});
