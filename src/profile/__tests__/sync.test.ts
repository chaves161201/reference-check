import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { upsertLinkedInUser } from "@/auth/upsert-user";
import { syncProfile } from "../sync";
import type { CandidateProfile } from "@/lib/linkedin-types";

const nubank = { urn: "company:111", name: "Nubank" };
const fake = (cur: typeof nubank | null): CandidateProfile => ({
  urn: "u",
  name: "Arthur",
  url: "linkedin.com/in/arthur",
  headline: "Eng",
  currentCompany: cur,
  experience: [
    {
      company: nubank,
      position: "Dev",
      startDate: "2022",
      endDate: cur ? null : "2024",
      interval: "",
      period: "",
    },
  ],
});

describe("sincronizar perfil", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    await db
      .insert(schema.companies)
      .values({ name: "Nubank", slug: "nubank", linkedinUrn: "company:111" });
  }, 60000);

  it("importa experiências e bloqueia a empresa atual (RN-001)", async () => {
    const u = await upsertLinkedInUser(db as never, { sub: "1", name: "A" });
    const r = await syncProfile(db, u.id, "linkedin.com/in/arthur", async () =>
      fake(nubank),
    );
    expect(r).toMatchObject({ imported: 1, autoBlocked: 1 });
    const blocks = await db
      .select()
      .from(schema.blockedCompanies)
      .where(eq(schema.blockedCompanies.userId, u.id));
    expect(blocks[0].origin).toBe("auto");
  });

  it("quem saiu da empresa deixa de ser bloqueado e sincronizar de novo não duplica", async () => {
    const u = await upsertLinkedInUser(db as never, { sub: "2", name: "B" });
    await syncProfile(db, u.id, "linkedin.com/in/b", async () => fake(nubank));
    await syncProfile(db, u.id, "linkedin.com/in/b", async () => fake(nubank));
    await syncProfile(db, u.id, "linkedin.com/in/b", async () => fake(null));
    const blocks = await db
      .select()
      .from(schema.blockedCompanies)
      .where(eq(schema.blockedCompanies.userId, u.id));
    const exp = await db
      .select()
      .from(schema.experiences)
      .where(eq(schema.experiences.userId, u.id));
    expect(blocks).toHaveLength(0);
    expect(exp).toHaveLength(1);
  });
});
