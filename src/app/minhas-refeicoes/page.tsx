"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Clock, MapPin, Wallet, AlertCircle, Check, Package, ChefHat, Truck, X, ChevronRight } from "lucide-react";
import Link from "next/link";

interface MealItem {
  id: string;
  meal_plan_id: string;
  restaurant_name: string;
  restaurant_slug: string;
  unit_name: string;
  menu_item_name: string;
  scheduled_date: string;
  scheduled_time: string;
  price: number;
  status: string;
  payment_status: string;
}

interface CreditBalance {
  restaurant_id: string;
  restaurant_name: string;
  balance: number;
}

interface CreditTransaction {
  type: string;
  amount: number;
  description: string;
  created_at: string;
  restaurant_name: string;
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  scheduled: { label: "Programado", color: "text-blue-700", bg: "bg-blue-50", icon: Calendar },
  paid: { label: "Pago", color: "text-green-700", bg: "bg-green-50", icon: Check },
  preparing: { label: "Em preparo", color: "text-orange-700", bg: "bg-orange-50", icon: ChefHat },
  delivering: { label: "Em entrega", color: "text-purple-700", bg: "bg-purple-50", icon: Truck },
  delivered: { label: "Entregue", color: "text-gray-500", bg: "bg-gray-50", icon: Package },
  cancelled: { label: "Cancelado", color: "text-red-700", bg: "bg-red-50", icon: X },
};

const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTH_NAMES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export default function MinhasRefeicoesPage() {
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [credits, setCredits] = useState<CreditBalance[]>([]);
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"upcoming" | "history" | "credits">("upcoming");
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const fetchData = () => {
    Promise.all([
      fetch("/api/meals?userId=demo-user-id").then((r) => r.json()),
      fetch("/api/credits?userId=demo-user-id").then((r) => r.json()),
    ]).then(([mealsData, creditsData]) => {
      const allItems = (mealsData.mealPlans || []).flatMap((p: { items: MealItem[] }) => p.items || []);
      setMeals(allItems);
      setCredits(creditsData.balances || []);
      setTransactions(creditsData.transactions || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const today = new Date().toISOString().split("T")[0];
  const upcomingMeals = meals
    .filter((m) => m.scheduled_date >= today && m.status !== "cancelled" && m.status !== "delivered")
    .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date) || a.scheduled_time.localeCompare(b.scheduled_time));
  const historyMeals = meals
    .filter((m) => m.status === "delivered" || m.status === "cancelled" || m.scheduled_date < today)
    .sort((a, b) => b.scheduled_date.localeCompare(a.scheduled_date));

  const totalCredits = credits.reduce((s, c) => s + c.balance, 0);

  const canCancel = (meal: MealItem) => {
    if (meal.status === "cancelled" || meal.status === "delivered") return false;
    const scheduledDateTime = new Date(`${meal.scheduled_date}T${meal.scheduled_time}:00`);
    const now = new Date();
    const hoursUntil = (scheduledDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    return hoursUntil >= 24;
  };

  const handleCancel = async (mealItem: MealItem) => {
    setCancellingId(mealItem.id);
    try {
      const res = await fetch(`/api/meals/${mealItem.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: "demo-user-id" }),
      });
      if (res.ok) {
        fetchData();
      }
    } catch {
      // handle silently
    }
    setCancellingId(null);
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + "T12:00:00");
    return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="px-5 py-3 flex items-center gap-3">
          <Link href="/" className="text-gray-400">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-base">Minhas Refeições</h1>
        </div>
      </header>

      {/* Credit banner */}
      {totalCredits > 0 && (
        <div className="px-5 pt-4">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-medium text-primary-200">Seus créditos</span>
            </div>
            <p className="text-2xl font-bold">R$ {totalCredits.toFixed(2).replace(".", ",")}</p>
            <div className="flex gap-3 mt-2">
              {credits.map((c) => (
                <span key={c.restaurant_id} className="text-xs text-primary-200">
                  {c.restaurant_name}: R$ {c.balance.toFixed(2).replace(".", ",")}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="px-5 pt-4">
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {([
            { key: "upcoming", label: "Próximas" },
            { key: "history", label: "Histórico" },
            { key: "credits", label: "Créditos" },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                tab === t.key ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-4">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : tab === "upcoming" ? (
          upcomingMeals.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Nenhuma refeição programada</p>
              <Link href="/" className="text-sm text-primary-600 font-medium mt-2 block">
                Programar refeições
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingMeals.map((meal) => {
                const status = STATUS_CONFIG[meal.status] || STATUS_CONFIG.scheduled;
                const StatusIcon = status.icon;
                return (
                  <div key={meal.id} className="rounded-2xl border border-gray-100 overflow-hidden">
                    <div className={`h-1.5 bg-gradient-to-r ${
                      meal.restaurant_slug === "olga-ri" ? "from-green-400 to-emerald-500" : "from-orange-400 to-red-500"
                    }`} />
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                            {meal.restaurant_name}
                          </span>
                          <h3 className="font-bold text-sm text-gray-900 mt-0.5">{meal.menu_item_name}</h3>
                        </div>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}>
                          <StatusIcon className="w-3 h-3 inline mr-0.5" />
                          {status.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(meal.scheduled_date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {meal.scheduled_time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                        <span className="text-sm font-bold text-gray-900">
                          R$ {meal.price.toFixed(2).replace(".", ",")}
                        </span>
                        {canCancel(meal) && (
                          <button
                            onClick={() => handleCancel(meal)}
                            disabled={cancellingId === meal.id}
                            className="text-xs text-red-500 font-medium flex items-center gap-1"
                          >
                            {cancellingId === meal.id ? (
                              <div className="w-3 h-3 border border-red-500 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <X className="w-3.5 h-3.5" />
                            )}
                            Cancelar
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : tab === "history" ? (
          historyMeals.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Nenhum pedido no histórico</p>
            </div>
          ) : (
            <div className="space-y-2">
              {historyMeals.map((meal) => {
                const status = STATUS_CONFIG[meal.status] || STATUS_CONFIG.scheduled;
                return (
                  <div key={meal.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                    <div className={`w-2 h-2 rounded-full ${meal.status === "cancelled" ? "bg-red-400" : "bg-green-400"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{meal.menu_item_name}</p>
                      <p className="text-xs text-gray-500">{meal.restaurant_name} · {formatDate(meal.scheduled_date)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-700">
                        R$ {meal.price.toFixed(2).replace(".", ",")}
                      </p>
                      <span className={`text-[10px] ${status.color}`}>{status.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          <div>
            {credits.length === 0 && transactions.length === 0 ? (
              <div className="text-center py-12">
                <Wallet className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Nenhum crédito disponível</p>
                <p className="text-xs text-gray-400 mt-1">
                  Créditos são gerados ao cancelar pedidos já pagos
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Balances by restaurant */}
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Saldo por restaurante</h3>
                  <div className="space-y-2">
                    {credits.map((c) => (
                      <div key={c.restaurant_id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <span className="text-sm font-medium text-gray-900">{c.restaurant_name}</span>
                        <span className="text-sm font-bold text-primary-600">
                          R$ {c.balance.toFixed(2).replace(".", ",")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Transactions */}
                {transactions.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Movimentações</h3>
                    <div className="space-y-2">
                      {transactions.map((t, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900">{t.description}</p>
                            <p className="text-xs text-gray-400">{t.restaurant_name}</p>
                          </div>
                          <span className={`text-sm font-bold ${t.type === "credit" ? "text-primary-600" : "text-red-500"}`}>
                            {t.type === "credit" ? "+" : "-"} R$ {Math.abs(t.amount).toFixed(2).replace(".", ",")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 safe-bottom z-50">
        <div className="flex items-center justify-around py-2">
          {[
            { key: "home", label: "Início", icon: "🏠", href: "/" },
            { key: "calendar", label: "Calendário", icon: "📅", href: "/calendario" },
            { key: "orders", label: "Pedidos", icon: "📦", href: "/minhas-refeicoes", active: true },
            { key: "admin", label: "Restaurante", icon: "🍽️", href: "/admin/dashboard" },
          ].map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
                item.active ? "text-primary-600" : "text-gray-400"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
