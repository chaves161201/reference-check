"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Filter, Search, Package, Check, ChefHat, Truck, X, Clock, CreditCard } from "lucide-react";
import Link from "next/link";

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  units: { id: string; name: string }[];
}

interface Order {
  id: string;
  user_name: string;
  user_email: string;
  scheduled_date: string;
  scheduled_time: string;
  menu_item_name: string;
  unit_name: string;
  price: number;
  status: string;
  payment_status: string;
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  scheduled: { label: "Programado", color: "text-blue-700", bg: "bg-blue-50" },
  paid: { label: "Pago", color: "text-green-700", bg: "bg-green-50" },
  preparing: { label: "Em preparo", color: "text-orange-700", bg: "bg-orange-50" },
  delivering: { label: "Em entrega", color: "text-purple-700", bg: "bg-purple-50" },
  delivered: { label: "Entregue", color: "text-gray-500", bg: "bg-gray-100" },
  cancelled: { label: "Cancelado", color: "text-red-700", bg: "bg-red-50" },
};

const PAYMENT_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  paid: { label: "Pago", color: "text-green-700", bg: "bg-green-50" },
  pending: { label: "Pendente", color: "text-amber-700", bg: "bg-amber-50" },
  refunded: { label: "Estornado", color: "text-red-700", bg: "bg-red-50" },
};

const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export default function PedidosPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState("");
  const [filterUnit, setFilterUnit] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetch("/api/restaurants")
      .then((r) => r.json())
      .then((d) => {
        const rests = (d.restaurants || []).map((r: Record<string, unknown>) => ({
          id: r.id,
          name: r.name,
          slug: r.slug,
          units: (r as Record<string, { id: string; name: string }[]>).units || [],
        }));
        setRestaurants(rests);
        if (rests.length > 0) setSelectedRestaurant(rests[0].id);
      });
  }, []);

  useEffect(() => {
    if (!selectedRestaurant) return;
    setLoading(true);
    const params = new URLSearchParams({ restaurantId: selectedRestaurant });
    if (filterDate) params.set("date", filterDate);
    if (filterUnit) params.set("unitId", filterUnit);
    if (filterStatus) params.set("status", filterStatus);

    fetch(`/api/admin/orders?${params}`)
      .then((r) => r.json())
      .then((d) => {
        setOrders(d.orders || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedRestaurant, filterDate, filterUnit, filterStatus]);

  const currentUnits = restaurants.find((r) => r.id === selectedRestaurant)?.units || [];
  const selectedName = restaurants.find((r) => r.id === selectedRestaurant)?.name || "";

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + "T12:00:00");
    return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1).toString().padStart(2, "0")}`;
  };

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
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex gap-6 text-sm">
            {[
              { label: "Dashboard", href: "/admin/dashboard", active: false },
              { label: "Pedidos", href: "/admin/pedidos", active: true },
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pedidos</h1>
            <p className="text-sm text-gray-500 mt-0.5">{selectedName} &middot; {orders.length} pedidos</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filtros</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Data</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Unidade</label>
              <select
                value={filterUnit}
                onChange={(e) => setFilterUnit(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700"
              >
                <option value="">Todas</option>
                {currentUnits.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700"
              >
                <option value="">Todos</option>
                <option value="scheduled">Programado</option>
                <option value="paid">Pago</option>
                <option value="preparing">Em preparo</option>
                <option value="delivering">Em entrega</option>
                <option value="delivered">Entregue</option>
                <option value="cancelled">Cancelado</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Nenhum pedido encontrado</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">ID</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">Consumidor</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">Data</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">Horário</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">Prato</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs">Unidade</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-500 text-xs">Valor</th>
                    <th className="text-center px-4 py-3 font-medium text-gray-500 text-xs">Status</th>
                    <th className="text-center px-4 py-3 font-medium text-gray-500 text-xs">Pagamento</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.scheduled;
                    const payment = PAYMENT_CONFIG[order.payment_status] || PAYMENT_CONFIG.pending;
                    return (
                      <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs text-gray-400">
                          {order.id.slice(0, 8)}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900">{order.user_name}</p>
                          <p className="text-xs text-gray-400">{order.user_email}</p>
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {formatDate(order.scheduled_date)}
                        </td>
                        <td className="px-4 py-3 text-gray-700">{order.scheduled_time}</td>
                        <td className="px-4 py-3 font-medium text-gray-900 max-w-[180px] truncate">
                          {order.menu_item_name}
                        </td>
                        <td className="px-4 py-3 text-gray-600">{order.unit_name}</td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">
                          R$ {order.price.toFixed(2).replace(".", ",")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full ${payment.bg} ${payment.color}`}>
                            {payment.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
