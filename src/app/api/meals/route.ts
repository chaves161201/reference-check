import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";
import { seedDatabase } from "@/lib/db/seed";
import { v4 as uuidv4 } from "uuid";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId");
    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    const db = getDb();
    seedDatabase();

    const plans = db
      .prepare(
        "SELECT * FROM meal_plans WHERE user_id = ? ORDER BY created_at DESC"
      )
      .all(userId) as Record<string, unknown>[];

    const result = plans.map((plan) => {
      const items = db
        .prepare(
          `SELECT mi.*,
                  r.name as restaurant_name, r.slug as restaurant_slug,
                  ru.name as unit_name,
                  menu.name as menu_item_name
           FROM meal_items mi
           JOIN restaurants r ON mi.restaurant_id = r.id
           JOIN restaurant_units ru ON mi.unit_id = ru.id
           JOIN menu_items menu ON mi.menu_item_id = menu.id
           WHERE mi.meal_plan_id = ?
           ORDER BY mi.scheduled_date, mi.scheduled_time`
        )
        .all(plan.id);
      return { ...plan, items };
    });

    return NextResponse.json({ mealPlans: result });
  } catch (error) {
    console.error("GET /api/meals error:", error);
    return NextResponse.json(
      { error: "Failed to fetch meal plans" },
      { status: 500 }
    );
  }
}

interface MealItemInput {
  restaurantId: string;
  unitId: string;
  menuItemId: string;
  scheduledDate: string;
  scheduledTime: string;
  price: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      paymentMode,
      items,
    }: { userId: string; paymentMode: string; items: MealItemInput[] } = body;

    if (!userId || !paymentMode || !items?.length) {
      return NextResponse.json(
        { error: "userId, paymentMode, and items are required" },
        { status: 400 }
      );
    }

    const db = getDb();
    const now = new Date().toISOString();

    const subtotal = items.reduce((sum, item) => sum + item.price, 0);

    let discount = 0;
    if (paymentMode === "prepaid") {
      const restaurantIds = [...new Set(items.map((i) => i.restaurantId))];
      let totalDiscount = 0;
      for (const rid of restaurantIds) {
        const restaurant = db
          .prepare("SELECT discount_percentage FROM restaurants WHERE id = ?")
          .get(rid) as { discount_percentage: number } | undefined;
        const pct = restaurant?.discount_percentage ?? 10;
        const restaurantSubtotal = items
          .filter((i) => i.restaurantId === rid)
          .reduce((sum, i) => sum + i.price, 0);
        totalDiscount += restaurantSubtotal * (pct / 100);
      }
      discount = Math.round(totalDiscount * 100) / 100;
    }

    const total = Math.round((subtotal - discount) * 100) / 100;
    const planId = uuidv4();

    const insertPlan = db.prepare(
      `INSERT INTO meal_plans (id, user_id, status, payment_mode, total_original, total_discount, total_final, created_at, updated_at)
       VALUES (?, ?, 'active', ?, ?, ?, ?, ?, ?)`
    );

    const insertItem = db.prepare(
      `INSERT INTO meal_items (id, meal_plan_id, user_id, restaurant_id, unit_id, menu_item_id, scheduled_date, scheduled_time, price, status, payment_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'scheduled', ?, ?)`
    );

    const transaction = db.transaction(() => {
      insertPlan.run(planId, userId, paymentMode, subtotal, discount, total, now, now);

      for (const item of items) {
        const paymentStatus = paymentMode === "prepaid" ? "paid" : "pending";
        insertItem.run(
          uuidv4(),
          planId,
          userId,
          item.restaurantId,
          item.unitId,
          item.menuItemId,
          item.scheduledDate,
          item.scheduledTime,
          item.price,
          paymentStatus,
          now
        );
      }
    });

    transaction();

    const plan = db.prepare("SELECT * FROM meal_plans WHERE id = ?").get(planId) as Record<string, unknown>;
    const mealItems = db
      .prepare("SELECT * FROM meal_items WHERE meal_plan_id = ?")
      .all(planId);

    return NextResponse.json({ ...plan, items: mealItems }, { status: 201 });
  } catch (error) {
    console.error("POST /api/meals error:", error);
    return NextResponse.json(
      { error: "Failed to create meal plan" },
      { status: 500 }
    );
  }
}
