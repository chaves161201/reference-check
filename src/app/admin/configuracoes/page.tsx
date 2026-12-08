"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Save, Check, Settings, Clock, Percent, ToggleLeft, ToggleRight, CalendarDays } from "lucide-react";
import Link from "next/link";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  available: number;
  category_name: string;
}

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  discount_percentage: number;
  menu_items?: MenuItem[];
}

const DAYS = [
  { key: "mon", label: "Segunda" },
  { key: "tue", label: "Terça" },
  { key: "wed", label: "Quarta" },
  { key: "thu", label: "Quinta" },
  { key: "fri", label: "Sexta" },
  { key: "sat", label: "Sábado" },
  { key: "sun", label: "Domingo" },
];

const LUNCH_SLOTS = ["11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00"];
const DINNER_SLOTS = ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export default function ConfiguracoesPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [discount, setDiscount] = useState(10);
  const [activeDays, setActiveDays] = useState<Set<string>>(new Set(["mon", "tue", "wed", "thu", "fri"]));
  const [activeSlots, setActiveSlots] = useState<Set<string>>(new Set(["11:30", "12:00", "12:30", "13:00"]));
  const [slotLimits, setSlotLimits] = useState<Record<string, number>>({});
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuAvailability, setMenuAvailability] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/restaurants")
      .then((r) => r.json())
      .then((d) => {
        const rests = d.restaurants || [];
        setRestaurants(rests);
        if (rests.length > 0) {
          setSelectedRestaurant(rests[0].slug);
          setDiscount(rests[0].discount_percentage || 10);
        }
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedRestaurant) return;
    fetch(`/api/restaurants/${selectedRestaurant}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.restaurant) {
          setDiscount(d.restaurant.discount_percentage || 10);
          const items = d.restaurant.menu_items || [];
          setMenuItems(items);
          const avail: Record<string, boolean> = {};
          items.forEach((item: MenuItem) => {
            avail[item.id] = item.available === 1;
          });
          setMenuAvailability(avail);
        }
      });
  }, [selectedRestaurant]);

  const toggleDay = (day: string) => {
    const newDays = new Set(activeDays);
    if (newDays.has(day)) newDays.delete(day);
    else newDays.add(day);
    setActiveDays(newDays);
  };

  const toggleSlot = (slot: string) => {
    const newSlots = new Set(activeSlots);
    if (newSlots.has(slot)) newSlots.delete(slot);
    else newSlots.add(slot);
    setActiveSlots(newSlots);
  };

  const toggleMenuItem = (id: string) => {
    setMenuAvailability({ ...menuAvailability, [id]: !menuAvailability[id] });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const selectedName = restaurants.find((r) => r.slug === selectedRestaurant)?.name || "";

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
                <option key={r.slug} value={r.slug}>{r.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex gap-6 text-sm">
            {[
              { label: "Dashboard", href: "/admin/dashboard", active: false },
              { label: "Pedidos", href: "/admin/pedidos", active: false },
              { label: "Configurações", href: "/admin/configuracoes", active: true },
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
            <h1 className="text-2xl font-bold text-gray-900">Configurações Comerciais</h1>
            <p className="text-sm text-gray-500 mt-0.5">{selectedName}</p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-primary-600 text-white rounded-xl px-5 py-2.5 text-sm font-semibold hover:bg-primary-700 transition-colors"
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? "Salvo!" : "Salvar alterações"}
          </button>
        </div>

        {/* Success toast */}
        {saved && (
          <div className="fixed top-4 right-4 z-50 bg-primary-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-in">
            <Check className="w-4 h-4" />
            <span className="text-sm font-medium">Configurações salvas com sucesso</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Discount */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Percent className="w-5 h-5 text-primary-600" />
              <h2 className="font-bold text-gray-900">Desconto de pagamento antecipado</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Percentual de desconto</span>
                <span className="text-2xl font-bold text-primary-600">{discount}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                step={1}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>0%</span>
                <span>25%</span>
              </div>
              <div className="bg-primary-50 rounded-xl p-3">
                <p className="text-xs text-primary-700">
                  Exemplo: Um pedido de R$ 40,00 custará{" "}
                  <strong>R$ {(40 * (1 - discount / 100)).toFixed(2).replace(".", ",")}</strong> com pagamento antecipado.
                </p>
              </div>
            </div>
          </div>

          {/* Operating days */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="w-5 h-5 text-primary-600" />
              <h2 className="font-bold text-gray-900">Dias de funcionamento</h2>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DAYS.map((day) => {
                const active = activeDays.has(day.key);
                return (
                  <button
                    key={day.key}
                    onClick={() => toggleDay(day.key)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary-50 text-primary-700 border border-primary-200"
                        : "bg-gray-50 text-gray-400 border border-gray-100"
                    }`}
                  >
                    {active ? (
                      <ToggleRight className="w-5 h-5 text-primary-600" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-gray-300" />
                    )}
                    {day.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery hours */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary-600" />
              <h2 className="font-bold text-gray-900">Horários de entrega</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Almoço</h3>
                <div className="flex flex-wrap gap-2">
                  {LUNCH_SLOTS.map((slot) => {
                    const active = activeSlots.has(slot);
                    return (
                      <button
                        key={slot}
                        onClick={() => toggleSlot(slot)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          active
                            ? "bg-primary-600 text-white"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Jantar</h3>
                <div className="flex flex-wrap gap-2">
                  {DINNER_SLOTS.map((slot) => {
                    const active = activeSlots.has(slot);
                    return (
                      <button
                        key={slot}
                        onClick={() => toggleSlot(slot)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          active
                            ? "bg-primary-600 text-white"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Slot limits */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-primary-600" />
              <h2 className="font-bold text-gray-900">Limite por horário</h2>
            </div>
            <p className="text-xs text-gray-500 mb-4">Máximo de pedidos que podem ser aceitos em cada faixa horária</p>
            <div className="space-y-2">
              {[...activeSlots].sort().map((slot) => (
                <div key={slot} className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-gray-700 w-14">{slot}</span>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={slotLimits[slot] || 50}
                    onChange={(e) => setSlotLimits({ ...slotLimits, [slot]: Number(e.target.value) })}
                    className="w-20 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 text-center"
                  />
                  <span className="text-xs text-gray-400">pedidos</span>
                </div>
              ))}
              {activeSlots.size === 0 && (
                <p className="text-sm text-gray-400">Ative horários ao lado para configurar limites</p>
              )}
            </div>
          </div>
        </div>

        {/* Menu availability */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-5 h-5 text-primary-600" />
            <h2 className="font-bold text-gray-900">Disponibilidade do cardápio</h2>
          </div>
          {menuItems.length === 0 ? (
            <p className="text-sm text-gray-400">Carregando cardápio...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {menuItems.map((item) => {
                const available = menuAvailability[item.id] ?? true;
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleMenuItem(item.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                      available
                        ? "bg-white border border-gray-100 hover:bg-gray-50"
                        : "bg-gray-50 border border-gray-100 opacity-60"
                    }`}
                  >
                    {available ? (
                      <ToggleRight className="w-5 h-5 text-primary-600 shrink-0" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-gray-300 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.category_name} &middot; R$ {item.price.toFixed(2).replace(".", ",")}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <p className="text-xs text-gray-400 text-center mt-6">
          Configurações demonstrativas. Alterações não são persistidas nesta versão.
        </p>
      </div>
    </div>
  );
}
