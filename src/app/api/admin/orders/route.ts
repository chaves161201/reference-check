import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";
import { seedDatabase } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    seedDatabase();
    const restaurantId = request.nextUrl.searchParams.get("restaurantId");
    if (!restaurantId) {
      return NextResponse.json(
        { error: "restaurantId is required" },
        { status: 400 }
      );
    }

    const date = request.nextUrl.searchParams.get("date");
    const unitId = request.nextUrl.searchParams.get("unitId");
    const status = request.nextUrl.searchParams.get("status");

    const db = getDb();

    let query = `
      SELECT mi.*,
             u.name as customer_name, u.email as customer_email,
             ru.name as unit_name, ru.address as unit_address,
             menu.name as dish_name, menu.price as dish_price,
             mp.payment_mode
      FROM meal_items mi
      JOIN users u ON mi.user_id = u.id
      JOIN restaurant_units ru ON mi.unit_id = ru.id
      JOIN menu_items menu ON mi.menu_item_id = menu.id
      JOIN meal_plans mp ON mi.meal_plan_id = mp.id
      WHERE mi.restaurant_id = ?
    `;
    const params: unknown[] = [restaurantId];

    if (date) {
      query += " AND mi.scheduled_date = ?";
      params.push(date);
    }

    if (unitId) {
      query += " AND mi.unit_id = ?";
      params.push(unitId);
    }

    if (status) {
      query += " AND mi.status = ?";
      params.push(status);
    }

    query += " ORDER BY mi.scheduled_date, mi.scheduled_time";

    const orders = db.prepare(query).all(...params);
    return NextResponse.json(orders);
  } catch (error) {
    console.error("GET /api/admin/orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
