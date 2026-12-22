import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { blockCompanyByName, getPreferences, savePreferences, unblockCompany } from "../preferences";

describe("preferências", () => {
  const db = drizzle(new PGlite(), { schema });
  let u = "", c1 = "", c2 = "";
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
    const [x] = await db.insert(schema.users).values({ name: "U" }).returning();
    u = x.id;
    await db.insert(schema.candidateProfiles).values({ userId: u });
    const [a] = await db.insert(schema.companies).values({ name: "Nubank", slug: "nu" }).returning();
    const [b] = await db.insert(schema.companies).values({ name: "Stone", slug: "st" }).returning();
    c1 = a.id; c2 = b.id;
  }, 60000);

  it("salva só valores válidos", async () => {
    await savePreferences(db, u, { workModels: ["remote", "xyz"], countries: ["BR", "ZZ"], interestRoles: [" Backend ", "", "Backend"], salaryExpectation: 20000 });
    const p = await getPreferences(db, u);
    expect(p).toMatchObject({ workModels: ["remote"], countries: ["BR"], interestRoles: ["Backend"], salaryExpectation: 20000 });
  });
  it("bloqueia e desbloqueia na mão, mas o automático fica", async () => {
    expect(await blockCompanyByName(db, u, "Inexistente")).toBe("not_found");
    expect(await blockCompanyByName(db, u, "Stone")).toBe("ok");
    await db.insert(schema.blockedCompanies).values({ userId: u, companyId: c1, origin: "auto" });
    expect(await unblockCompany(db, u, c1)).toBe("auto_locked");
    expect(await unblockCompany(db, u, c2)).toBe("ok");
    expect((await getPreferences(db, u)).blocked.map((b) => b.name)).toEqual(["Nubank"]);
  });
});
