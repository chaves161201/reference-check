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

    const restaurantId = request.nextUrl.searchParams.get("restaurantId");
    const db = getDb();

    let balanceQuery = `
      SELECT ct.restaurant_id, r.name as restaurant_name,
             COALESCE(SUM(CASE WHEN ct.type = 'credit' THEN ct.amount ELSE -ct.amount END), 0) as balance
      FROM credit_transactions ct
      JOIN restaurants r ON ct.restaurant_id = r.id
      WHERE ct.user_id = ?
    `;
    const balanceParams: unknown[] = [userId];

    if (restaurantId) {
      balanceQuery += " AND ct.restaurant_id = ?";
      balanceParams.push(restaurantId);
    }

    balanceQuery += " GROUP BY ct.restaurant_id HAVING balance > 0";

    const balances = db.prepare(balanceQuery).all(...balanceParams) as {
      restaurant_id: string;
      restaurant_name: string;
      balance: number;
    }[];

    let txnQuery = `
      SELECT ct.*, r.name as restaurant_name
      FROM credit_transactions ct
      JOIN restaurants r ON ct.restaurant_id = r.id
      WHERE ct.user_id = ?
    `;
    const txnParams: unknown[] = [userId];

    if (restaurantId) {
      txnQuery += " AND ct.restaurant_id = ?";
      txnParams.push(restaurantId);
    }

    txnQuery += " ORDER BY ct.created_at DESC LIMIT 50";

    const transactions = db.prepare(txnQuery).all(...txnParams);

    return NextResponse.json({ balances, transactions });
  } catch (error) {
    console.error("GET /api/credits error:", error);
    return NextResponse.json(
      { error: "Failed to fetch credits" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, restaurantId, amount, referenceId } = body;

    if (!userId || !restaurantId || !amount) {
      return NextResponse.json(
        { error: "userId, restaurantId, and amount are required" },
        { status: 400 }
      );
    }

    const db = getDb();

    const currentBalance = db
      .prepare(
        `SELECT COALESCE(SUM(CASE WHEN type = 'credit' THEN amount ELSE -amount END), 0) as balance
         FROM credit_transactions WHERE user_id = ? AND restaurant_id = ?`
      )
      .get(userId, restaurantId) as { balance: number };

    if (currentBalance.balance < amount) {
      return NextResponse.json(
        { error: "Insufficient credit balance", available: currentBalance.balance },
        { status: 400 }
      );
    }

    const newBalance =
      Math.round((currentBalance.balance - amount) * 100) / 100;
    const now = new Date().toISOString();
    const txnId = uuidv4();

    db.prepare(
      `INSERT INTO credit_transactions (id, user_id, restaurant_id, type, amount, balance_after, description, reference_id, created_at)
       VALUES (?, ?, ?, 'debit', ?, ?, ?, ?, ?)`
    ).run(
      txnId,
      userId,
      restaurantId,
      amount,
      newBalance,
      "Crédito utilizado em pedido",
      referenceId || null,
      now
    );

    return NextResponse.json({
      success: true,
      transaction_id: txnId,
      new_balance: newBalance,
    });
  } catch (error) {
    console.error("POST /api/credits error:", error);
    return NextResponse.json(
      { error: "Failed to use credits" },
      { status: 500 }
    );
  }
}
