import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let _db: ReturnType<typeof create> | undefined;

function create() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL não definida");
  return drizzle(new Pool({ connectionString: url }), { schema });
}

/** Conexão preguiçosa: o build não precisa da variável. */
export function db() {
  return (_db ??= create());
}
export * as schema from "./schema";
