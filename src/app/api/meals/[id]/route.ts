import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db/schema";
import { seedDatabase } from "@/lib/db/seed";
import { v4 as uuidv4 } from "uuid";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDb();
    seedDatabase();

    const plan = db
      .prepare("SELECT * FROM meal_plans WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;

    if (!plan) {
      return NextResponse.json(
        { error: "Meal plan not found" },
        { status: 404 }
      );
    }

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
      .all(id);

    return NextResponse.json({ ...plan, items });
  } catch (error) {
    console.error("GET /api/meals/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch meal plan" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDb();
    seedDatabase();

    const item = db
      .prepare("SELECT * FROM meal_items WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;

    if (!item) {
      const plan = db
        .prepare("SELECT * FROM meal_plans WHERE id = ?")
        .get(id) as Record<string, unknown> | undefined;
      if (plan) {
        db.prepare(
          "UPDATE meal_items SET status = 'cancelled' WHERE meal_plan_id = ?"
        ).run(id);
        db.prepare(
          "UPDATE meal_plans SET status = 'cancelled', updated_at = ? WHERE id = ?"
        ).run(new Date().toISOString(), id);
        return NextResponse.json({ success: true, cancelled: id });
      }
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    if (item.status === "cancelled") {
      return NextResponse.json({ error: "Already cancelled" }, { status: 400 });
    }

    const scheduledDateTime = new Date(
      `${item.scheduled_date}T${item.scheduled_time}:00`
    );
    const now = new Date();
    const hoursUntil =
      (scheduledDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (hoursUntil < 24) {
      return NextResponse.json(
        {
          error:
            "Cancelamento não permitido com menos de 24 horas da entrega programada",
        },
        { status: 400 }
      );
    }

    const transaction = db.transaction(() => {
      db.prepare(
        "UPDATE meal_items SET status = 'cancelled' WHERE id = ?"
      ).run(id);

      if (item.payment_status === "paid") {
        db.prepare(
          "UPDATE meal_items SET payment_status = 'refunded' WHERE id = ?"
        ).run(id);

        const txnNow = new Date().toISOString();

        const currentBalance = db
          .prepare(
            `SELECT COALESCE(SUM(CASE WHEN type = 'credit' THEN amount ELSE -amount END), 0) as balance
             FROM credit_transactions WHERE user_id = ? AND restaurant_id = ?`
          )
          .get(item.user_id, item.restaurant_id) as { balance: number };

        const newBalance =
          Math.round((currentBalance.balance + (item.price as number)) * 100) /
          100;

        db.prepare(
          `INSERT INTO credit_transactions (id, user_id, restaurant_id, type, amount, balance_after, description, reference_id, created_at)
           VALUES (?, ?, ?, 'credit', ?, ?, ?, ?, ?)`
        ).run(
          uuidv4(),
          item.user_id,
          item.restaurant_id,
          item.price,
          newBalance,
          "Crédito por cancelamento de refeição",
          id,
          txnNow
        );
      }
    });

    transaction();

    return NextResponse.json({ success: true, cancelled: id });
  } catch (error) {
    console.error("DELETE /api/meals/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to cancel" },
      { status: 500 }
    );
  }
}
