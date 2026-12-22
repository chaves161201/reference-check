import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { pushSchema } from "drizzle-kit/api";
import { beforeAll, describe, expect, it } from "vitest";
import * as schema from "@/db/schema";
import { listNotifications, markAllRead } from "../list";

describe("notificações", () => {
  const db = drizzle(new PGlite(), { schema });
  beforeAll(async () => {
    const { apply } = await pushSchema(schema, db as never);
    await apply();
  }, 60000);
  it("lista só as do usuário e marca como lidas", async () => {
    const [a, b] = await db.insert(schema.users).values([{ name: "A" }, { name: "B" }]).returning();
    await db.insert(schema.notifications).values([
      { userId: a.id, type: "x", title: "pra A" },
      { userId: b.id, type: "x", title: "pra B" },
    ]);
    const l = await listNotifications(db, a.id);
    expect(l.map((n) => n.title)).toEqual(["pra A"]);
    await markAllRead(db, a.id);
    expect((await listNotifications(db, a.id))[0].read).toBe(true);
    expect((await listNotifications(db, b.id))[0].read).toBe(false);
  });
});
