import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { upsertLinkedInUser } from "@/auth/upsert-user";
import { claimShadowUser, sameName, UrlInUseError } from "../claim";
import { syncProfile } from "../sync";
import { findOrCreateReferee } from "@/referrals/referee";
import { createRequest } from "@/referrals/request";
import type { CandidateProfile } from "@/lib/linkedin-types";

const co = (n: string) => ({ urn: `company:${n}`, name: n });
const prof = (name: string, company = co("Beta")): CandidateProfile => ({
  urn: "u", name, url: "x", headline: "", currentCompany: company,
  experience: [{ company, position: "Dev", startDate: "2022", endDate: null, interval: "", period: "" }],
});

describe("juntar usuário sombra à conta real", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  it("compara primeiro e último nome sem acento", () => {
    expect(sameName("João da Silva", "joao silva")).toBe(true);
    expect(sameName("João Silva", "Maria Silva")).toBe(false);
  });

  it("pedido feito antes da conta passa pra conta real", async () => {
    const ana = await upsertLinkedInUser(db as never, { sub: "a", name: "Ana Souza" });
    await syncProfile(db, ana.id, "linkedin.com/in/ana", async () => prof("Ana Souza", co("Alfa")));
    const shadow = await findOrCreateReferee(db, "linkedin.com/in/bruno", async () => prof("Bruno Lima"));
    const r = await createRequest(db as never, ana.id, shadow.id, "oi");
    expect(r).toMatchObject({ ok: true });
    const bruno = await upsertLinkedInUser(db as never, { sub: "b", name: "Bruno Lima" });
    expect(await claimShadowUser(db, bruno.id, "linkedin.com/in/bruno")).toBe("merged");
    const reqs = await db.select().from(schema.referralRequests).where(eq(schema.referralRequests.targetId, bruno.id));
    expect(reqs).toHaveLength(1);
    const gone = await db.select().from(schema.users).where(eq(schema.users.id, shadow.id));
    expect(gone).toHaveLength(0);
  });

  it("link de outra pessoa não junta", async () => {
    const shadow = await findOrCreateReferee(db, "linkedin.com/in/carla", async () => prof("Carla Dias"));
    expect(shadow.isNew).toBe(true);
    const intruso = await upsertLinkedInUser(db as never, { sub: "z", name: "Zé Pereira" });
    await expect(claimShadowUser(db, intruso.id, "linkedin.com/in/carla")).rejects.toBeInstanceOf(UrlInUseError);
  });
});
