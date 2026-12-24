import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let _db: ReturnType<typeof create> | undefined;

function create() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL não definida");
  // serverless: cada instância abre poucas conexões, senão o pooler do Supabase estoura o limite
  return drizzle(new Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10_000, connectionTimeoutMillis: 8_000 }), { schema });
}

/** Conexão preguiçosa: o build não precisa da variável. */
export function db() {
  return (_db ??= create());
}
export * as schema from "./schema";
