"use client";

import { useState, useEffect } from "react";
import { BarChart3, Calendar, Clock, DollarSign, TrendingUp, Users, Package, CreditCard, AlertCircle, ArrowLeft, ChevronDown, Utensils } from "lucide-react";
import Link from "next/link";

interface DashboardData {
  summary: {
    scheduledOrders: number;
    projectedRevenue: number;
    prepaidOrders: number;
    individualOrders: number;
    averageTicket: number;
    cancellations: number;
    creditsGenerated: number;
  };
  charts: {
    ordersByDay: { date: string; count: number; revenue: number }[];
    ordersByHour: { time: string; count: number }[];
    topDishes: { dish_name: string; count: number; revenue: number }[];
    ordersByUnit: { unit_name: string; count: number }[];
  };
}

interface Restaurant {
  id: string;
  name: string;
  slug: string;
}

export default function AdminDashboard() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>("");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/restaurants")
      .then((r) => r.json())
      .then((d) => {
        const rests = d.restaurants || [];
        setRestaurants(rests);
        if (rests.length > 0) {
          setSelectedRestaurant(rests[0].id);
        }
      });
  }, []);

  useEffect(() => {
    if (!selectedRestaurant) return;
    setLoading(true);
    fetch(`/api/admin/dashboard?restaurantId=${selectedRestaurant}`)
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedRestaurant]);

  const selectedName = restaurants.find((r) => r.id === selectedRestaurant)?.name || "";
  const DAY_NAMES: Record<string, string> = { "0": "Dom", "1": "Seg", "2": "Ter", "3": "Qua", "4": "Qui", "5": "Sex", "6": "Sáb" };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="text-gray-400 hover:text-gray-600">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-lg">Prato Certo</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Painel do Restaurante</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedRestaurant}
                onChange={(e) => setSelectedRestaurant(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-medium text-gray-700 cursor-pointer"
              >
                {restaurants.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        {/* Sub nav */}
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex gap-6 text-sm">
            {[
              { label: "Dashboard", href: "/admin/dashboard", active: true },
              { label: "Pedidos", href: "/admin/pedidos", active: false },
              { label: "Configurações", href: "/admin/configuracoes", active: false },
              { label: "Integrações", href: "/admin/integracoes", active: false },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`py-3 border-b-2 font-medium transition-colors ${
                  item.active
                    ? "border-primary-600 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{selectedName}</h1>
          <p className="text-sm text-gray-500 mt-0.5">Previsibilidade de demanda dos próximos 7 dias</p>
        </div>

        {loading || !data ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <StatCard
                icon={Package}
                label="Pedidos programados"
                value={data.summary.scheduledOrders.toString()}
                color="bg-blue-50 text-blue-600"
              />
              <StatCard
                icon={DollarSign}
                label="Receita prevista"
                value={`R$ ${data.summary.projectedRevenue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
                color="bg-green-50 text-green-600"
              />
              <StatCard
                icon={CreditCard}
                label="Pagos antecipado"
                value={data.summary.prepaidOrders.toString()}
                sub={`${data.summary.individualOrders} individual`}
                color="bg-purple-50 text-purple-600"
              />
              <StatCard
                icon={TrendingUp}
                label="Ticket médio"
                value={`R$ ${data.summary.averageTicket.toFixed(2).replace(".", ",")}`}
                color="bg-amber-50 text-amber-600"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Orders by day */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-gray-400" />
                  Pedidos por dia
                </h3>
                <div className="space-y-3">
                  {data.charts.ordersByDay.map((d) => {
                    const maxCount = Math.max(...data.charts.ordersByDay.map((x) => x.count), 1);
                    const pct = (d.count / maxCount) * 100;
                    const dayDate = new Date(d.date + "T12:00:00");
                    const dayName = DAY_NAMES[dayDate.getDay().toString()] || d.date;
                    return (
                      <div key={d.date} className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-500 w-8">{dayName}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full flex items-center pl-2 transition-all"
                            style={{ width: `${Math.max(pct, 10)}%` }}
                          >
                            <span className="text-[10px] font-bold text-white">{d.count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Orders by hour */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  Pedidos por horário
                </h3>
                <div className="space-y-3">
                  {data.charts.ordersByHour.map((h) => {
                    const maxCount = Math.max(...data.charts.ordersByHour.map((x) => x.count), 1);
                    const pct = (h.count / maxCount) * 100;
                    return (
                      <div key={h.time} className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-500 w-12">{h.time}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full flex items-center pl-2 transition-all"
                            style={{ width: `${Math.max(pct, 10)}%` }}
                          >
                            <span className="text-[10px] font-bold text-white">{h.count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top dishes */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-gray-400" />
                  Pratos mais pedidos
                </h3>
                <div className="space-y-3">
                  {data.charts.topDishes.map((dish, idx) => (
                    <div key={dish.dish_name} className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx === 0 ? "bg-amber-100 text-amber-700" :
                        idx === 1 ? "bg-gray-200 text-gray-600" :
                        idx === 2 ? "bg-orange-100 text-orange-600" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{dish.dish_name}</p>
                        <p className="text-xs text-gray-400">{dish.count} pedidos</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        R$ {dish.revenue.toFixed(0)}
                      </span>
                    </div>
                  ))}
                  {data.charts.topDishes.length === 0 && (
                    <p className="text-sm text-gray-400">Nenhum pedido ainda</p>
                  )}
                </div>
              </div>

              {/* Orders by unit */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  Pedidos por unidade
                </h3>
                <div className="space-y-3">
                  {data.charts.ordersByUnit.map((u) => {
                    const maxCount = Math.max(...data.charts.ordersByUnit.map((x) => x.count), 1);
                    const pct = (u.count / maxCount) * 100;
                    return (
                      <div key={u.unit_name} className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-500 w-24 truncate">{u.unit_name}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className="h-full bg-purple-500 rounded-full flex items-center pl-2 transition-all"
                            style={{ width: `${Math.max(pct, 10)}%` }}
                          >
                            <span className="text-[10px] font-bold text-white">{u.count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {data.charts.ordersByUnit.length === 0 && (
                    <p className="text-sm text-gray-400">Nenhum pedido ainda</p>
                  )}
                </div>
              </div>
            </div>

            {/* Additional stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  <span className="text-xs font-medium text-gray-500">Cancelamentos</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{data.summary.cancellations}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-medium text-gray-500">Créditos gerados</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {data.summary.creditsGenerated.toFixed(0)}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-primary-500" />
                  <span className="text-xs font-medium text-gray-500">Taxa de antecipação</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {data.summary.scheduledOrders > 0
                    ? Math.round((data.summary.prepaidOrders / data.summary.scheduledOrders) * 100)
                    : 0}%
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-xs text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}
