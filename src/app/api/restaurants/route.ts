import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";
import { seedDatabase } from "@/lib/db/seed";

export async function GET() {
  try {
    const db = getDb();
    seedDatabase();

    const restaurants = db
      .prepare("SELECT * FROM restaurants")
      .all() as Record<string, unknown>[];

    const result = restaurants.map((r) => {
      const units = db
        .prepare("SELECT * FROM restaurant_units WHERE restaurant_id = ?")
        .all(r.id) as { id: string; name: string }[];
      const categories = db
        .prepare(
          "SELECT * FROM menu_categories WHERE restaurant_id = ? ORDER BY sort_order"
        )
        .all(r.id) as { id: string; name: string }[];
      return {
        ...r,
        units,
        categories: categories.map((c) => c.name),
        units_count: units.length,
      };
    });

    return NextResponse.json({ restaurants: result });
  } catch (error) {
    console.error("GET /api/restaurants error:", error);
    return NextResponse.json(
      { error: "Failed to fetch restaurants" },
      { status: 500 }
    );
  }
}
