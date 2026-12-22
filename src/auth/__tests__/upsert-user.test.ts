import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { upsertLinkedInUser } from "../upsert-user";

describe("login com LinkedIn", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);

  it("primeiro acesso cria usuário, consentimento e perfil fechado", async () => {
    const u = await upsertLinkedInUser(db as never, {
      sub: "abc",
      name: "Arthur",
      email: "a@x.com",
    });
    expect(u.consentAt).not.toBeNull();
    const [p] = await db
      .select()
      .from(schema.candidateProfiles)
      .where(eq(schema.candidateProfiles.userId, u.id));
    expect(p.status).toBe("closed");
  });

  it("segundo acesso não duplica nem muda o consentimento", async () => {
    const a = await upsertLinkedInUser(db as never, { sub: "z", name: "Z" });
    const b = await upsertLinkedInUser(db as never, { sub: "z", name: "Z2" });
    expect(b.id).toBe(a.id);
    expect(b.name).toBe("Z2");
    expect(b.consentAt?.getTime()).toBe(a.consentAt?.getTime());
  });
});
