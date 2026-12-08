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

    const db = getDb();

    const today = new Date().toISOString().split("T")[0];
    const nextWeek = new Date(Date.now() + 7 * 86400000)
      .toISOString()
      .split("T")[0];

    const scheduledOrders = db
      .prepare(
        `SELECT COUNT(*) as count FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status != 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { count: number };

    const revenue = db
      .prepare(
        `SELECT COALESCE(SUM(price), 0) as total FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status != 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { total: number };

    const prepaidCount = db
      .prepare(
        `SELECT COUNT(*) as count FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND payment_status = 'paid' AND status != 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { count: number };

    const individualCount = db
      .prepare(
        `SELECT COUNT(*) as count FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND payment_status = 'pending' AND status != 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { count: number };

    const avgTicket = db
      .prepare(
        `SELECT COALESCE(AVG(price), 0) as avg FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status != 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { avg: number };

    const cancellations = db
      .prepare(
        `SELECT COUNT(*) as count FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status = 'cancelled'`
      )
      .get(restaurantId, today, nextWeek) as { count: number };

    const creditsGenerated = db
      .prepare(
        `SELECT COALESCE(SUM(amount), 0) as total FROM credit_transactions
         WHERE restaurant_id = ? AND type = 'credit'`
      )
      .get(restaurantId) as { total: number };

    const ordersByDay = db
      .prepare(
        `SELECT scheduled_date as date, COUNT(*) as count, COALESCE(SUM(price), 0) as revenue
         FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status != 'cancelled'
         GROUP BY scheduled_date ORDER BY scheduled_date`
      )
      .all(restaurantId, today, nextWeek);

    const ordersByHour = db
      .prepare(
        `SELECT scheduled_time as time, COUNT(*) as count
         FROM meal_items
         WHERE restaurant_id = ? AND scheduled_date BETWEEN ? AND ? AND status != 'cancelled'
         GROUP BY scheduled_time ORDER BY scheduled_time`
      )
      .all(restaurantId, today, nextWeek);

    const ordersByUnit = db
      .prepare(
        `SELECT ru.name as unit_name, COUNT(*) as count
         FROM meal_items mi
         JOIN restaurant_units ru ON mi.unit_id = ru.id
         WHERE mi.restaurant_id = ? AND mi.scheduled_date BETWEEN ? AND ? AND mi.status != 'cancelled'
         GROUP BY mi.unit_id ORDER BY count DESC`
      )
      .all(restaurantId, today, nextWeek);

    const topDishes = db
      .prepare(
        `SELECT menu.name as dish_name, COUNT(*) as count, COALESCE(SUM(mi.price), 0) as revenue
         FROM meal_items mi
         JOIN menu_items menu ON mi.menu_item_id = menu.id
         WHERE mi.restaurant_id = ? AND mi.scheduled_date BETWEEN ? AND ? AND mi.status != 'cancelled'
         GROUP BY mi.menu_item_id ORDER BY count DESC LIMIT 10`
      )
      .all(restaurantId, today, nextWeek);

    return NextResponse.json({
      summary: {
        scheduledOrders: scheduledOrders.count,
        projectedRevenue: Math.round(revenue.total * 100) / 100,
        prepaidOrders: prepaidCount.count,
        individualOrders: individualCount.count,
        averageTicket: Math.round(avgTicket.avg * 100) / 100,
        cancellations: cancellations.count,
        creditsGenerated: Math.round(creditsGenerated.total * 100) / 100,
      },
      charts: {
        ordersByDay,
        ordersByHour,
        ordersByUnit,
        topDishes,
      },
    });
  } catch (error) {
    console.error("GET /api/admin/dashboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
