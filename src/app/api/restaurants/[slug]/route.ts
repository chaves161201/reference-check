import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";
import { seedDatabase } from "@/lib/db/seed";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const db = getDb();
    seedDatabase();

    const restaurant = db
      .prepare("SELECT * FROM restaurants WHERE slug = ?")
      .get(slug) as Record<string, unknown> | undefined;

    if (!restaurant) {
      return NextResponse.json(
        { error: "Restaurant not found" },
        { status: 404 }
      );
    }

    const units = db
      .prepare("SELECT * FROM restaurant_units WHERE restaurant_id = ?")
      .all(restaurant.id) as { id: string; name: string; address: string }[];

    const categories = db
      .prepare(
        "SELECT * FROM menu_categories WHERE restaurant_id = ? ORDER BY sort_order"
      )
      .all(restaurant.id) as { id: string; name: string }[];

    const menuItems = db
      .prepare(`
        SELECT mi.*, mc.name as category_name
        FROM menu_items mi
        JOIN menu_categories mc ON mi.category_id = mc.id
        WHERE mi.restaurant_id = ? AND mi.available = 1
        ORDER BY mc.sort_order, mi.name
      `)
      .all(restaurant.id);

    return NextResponse.json({
      restaurant: {
        ...restaurant,
        units,
        categories,
        menu_items: menuItems,
      },
    });
  } catch (error) {
    console.error("GET /api/restaurants/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch restaurant" },
      { status: 500 }
    );
  }
}
