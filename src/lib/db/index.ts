import { getDb } from "./schema";
import { seedDatabase } from "./seed";

export { getDb } from "./schema";
export { seedDatabase } from "./seed";

export function initDb() {
  getDb();
  seedDatabase();
}
