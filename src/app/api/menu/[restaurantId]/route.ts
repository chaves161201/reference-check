import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ restaurantId: string }> }
) {
  try {
    const { restaurantId } = await params;
    const categoryId = request.nextUrl.searchParams.get("category_id");
    const db = getDb();

    let query = `
      SELECT mi.*, mc.name as category_name, mc.sort_order as category_sort
      FROM menu_items mi
      JOIN menu_categories mc ON mi.category_id = mc.id
      WHERE mi.restaurant_id = ? AND mi.available = 1
    `;
    const queryParams: unknown[] = [restaurantId];

    if (categoryId) {
      query += " AND mi.category_id = ?";
      queryParams.push(categoryId);
    }

    query += " ORDER BY mc.sort_order, mi.name";

    const items = db.prepare(query).all(...queryParams);
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/menu/[restaurantId] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch menu" },
      { status: 500 }
    );
  }
}
