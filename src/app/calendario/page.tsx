"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Clock, ChevronRight, Calendar, Edit2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SelectedItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface SelectionData {
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  discount: number;
  unitId: string;
  unitName: string;
  items: SelectedItem[];
}

interface MealSlot {
  restaurantId: string;
  restaurantName: string;
  restaurantSlug: string;
  menuItemId: string;
  menuItemName: string;
  unitId: string;
  unitName: string;
  scheduledTime: string;
  price: number;
  category: string;
}

const TIME_SLOTS = ["11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "19:00", "19:30", "20:00"];
const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTH_NAMES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatDateKey(d: Date): string {
  return d.toISOString().split("T")[0];
}

export default function CalendarioPage() {
  const router = useRouter();
  const [days, setDays] = useState<Date[]>([]);
  const [selectedDay, setSelectedDay] = useState(0);

  useEffect(() => {
    const result: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      result.push(d);
    }
    setDays(result);
  }, []);
  const [meals, setMeals] = useState<Record<string, MealSlot>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [pendingItem, setPendingItem] = useState<SelectedItem | null>(null);
  const [selectionData, setSelectionData] = useState<SelectionData | null>(null);
  const [allRestaurants, setAllRestaurants] = useState<{ id: string; slug: string; name: string; discount: number; unitId: string; unitName: string }[]>([]);

  useEffect(() => {
    const stored = sessionStorage.getItem("calendarSelection");
    if (stored) {
      setSelectionData(JSON.parse(stored));
    }
    fetch("/api/restaurants")
      .then((r) => r.json())
      .then((data) => {
        if (data.restaurants) {
          setAllRestaurants(
            data.restaurants.map((r: Record<string, unknown>) => ({
              id: r.id,
              slug: r.slug,
              name: r.name,
              discount: r.discount_percentage,
              unitId: (r as Record<string, unknown[]>).units?.[0] || "",
              unitName: "",
            }))
          );
        }
      });
  }, []);

  if (days.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const currentDateKey = formatDateKey(days[selectedDay]);
  const currentMeal = meals[currentDateKey];
  const mealCount = Object.keys(meals).length;
  const totalOriginal = Object.values(meals).reduce((s, m) => s + m.price, 0);
  const discount = selectionData?.discount || 10;

  const assignMeal = (item: SelectedItem, time: string) => {
    if (!selectionData) return;
    const dateKey = formatDateKey(days[selectedDay]);
    setMeals({
      ...meals,
      [dateKey]: {
        restaurantId: selectionData.restaurantId,
        restaurantName: selectionData.restaurantName,
        restaurantSlug: selectionData.restaurantSlug,
        menuItemId: item.id,
        menuItemName: item.name,
        unitId: selectionData.unitId,
        unitName: selectionData.unitName || "",
        scheduledTime: time,
        price: item.price,
        category: item.category,
      },
    });
    setShowAddModal(false);
    setShowTimeModal(false);
    setPendingItem(null);
  };

  const removeMeal = (dateKey: string) => {
    const newMeals = { ...meals };
    delete newMeals[dateKey];
    setMeals(newMeals);
  };

  const goToCheckout = () => {
    const checkoutData = {
      meals,
      totalOriginal,
      discount,
      restaurantId: selectionData?.restaurantId,
      restaurantName: selectionData?.restaurantName,
    };
    sessionStorage.setItem("checkoutData", JSON.stringify(checkoutData));
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen bg-white pb-40">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="px-5 py-3 flex items-center gap-3">
          <Link href="/" className="text-gray-400">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-base">Calendário de Refeições</h1>
            <p className="text-xs text-gray-400">Próximos 7 dias</p>
          </div>
        </div>
      </header>

      {/* Day selector */}
      <div className="px-5 py-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {days.map((day, idx) => {
            const dateKey = formatDateKey(day);
            const hasMeal = !!meals[dateKey];
            const isSelected = idx === selectedDay;
            return (
              <button
                key={idx}
                onClick={() => setSelectedDay(idx)}
                className={`shrink-0 flex flex-col items-center gap-1 w-14 py-2.5 rounded-xl transition-all ${
                  isSelected
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-200"
                    : hasMeal
                      ? "bg-primary-50 text-primary-700 border border-primary-200"
                      : "bg-gray-50 text-gray-600"
                }`}
              >
                <span className="text-[10px] font-medium uppercase">
                  {DAY_NAMES[day.getDay()]}
                </span>
                <span className="text-lg font-bold">{day.getDate()}</span>
                <span className="text-[10px]">
                  {MONTH_NAMES[day.getMonth()]}
                </span>
                {hasMeal && (
                  <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-white" : "bg-primary-500"}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day detail */}
      <div className="px-5 pb-6">
        <h2 className="text-sm font-bold text-gray-900 mb-3">
          {DAY_NAMES[days[selectedDay].getDay()]}, {days[selectedDay].getDate()} de{" "}
          {MONTH_NAMES[days[selectedDay].getMonth()]}
        </h2>

        {currentMeal ? (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${currentMeal.restaurantSlug === "olga-ri" ? "from-green-400 to-emerald-500" : "from-orange-400 to-red-500"}`} />
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                    {currentMeal.restaurantName}
                  </span>
                  <h3 className="font-bold text-gray-900 mt-0.5">{currentMeal.menuItemName}</h3>
                  <span className="text-xs text-gray-500">{currentMeal.category}</span>
                </div>
                <button
                  onClick={() => removeMeal(currentDateKey)}
                  className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3.5 h-3.5" />
                  {currentMeal.scheduledTime}
                </div>
                <span className="text-sm font-bold text-gray-900">
                  R$ {currentMeal.price.toFixed(2).replace(".", ",")}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => {
              if (selectionData && selectionData.items.length > 0) {
                setShowAddModal(true);
              } else {
                router.push("/");
              }
            }}
            className="w-full border-2 border-dashed border-gray-200 rounded-2xl py-8 flex flex-col items-center gap-2 text-gray-400 hover:border-primary-300 hover:text-primary-500 transition-colors"
          >
            <Plus className="w-6 h-6" />
            <span className="text-sm font-medium">Adicionar refeição</span>
            {!selectionData && (
              <span className="text-xs">Escolha um restaurante primeiro</span>
            )}
          </button>
        )}
      </div>

      {/* Week overview */}
      <div className="px-5 pb-6">
        <h2 className="text-sm font-bold text-gray-900 mb-3">Resumo da semana</h2>
        <div className="space-y-2">
          {days.map((day, idx) => {
            const dateKey = formatDateKey(day);
            const meal = meals[dateKey];
            return (
              <div
                key={idx}
                onClick={() => setSelectedDay(idx)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${
                  idx === selectedDay ? "bg-gray-50" : "hover:bg-gray-50/50"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center text-xs shrink-0 ${
                  meal ? "bg-primary-100 text-primary-700" : "bg-gray-100 text-gray-400"
                }`}>
                  <span className="font-bold text-sm">{day.getDate()}</span>
                  <span className="text-[9px] uppercase">{DAY_NAMES[day.getDay()]}</span>
                </div>
                {meal ? (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{meal.menuItemName}</p>
                    <p className="text-xs text-gray-500">
                      {meal.restaurantName} · {meal.scheduledTime}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 flex-1">Sem refeição</p>
                )}
                {meal && (
                  <span className="text-sm font-semibold text-gray-700">
                    R$ {meal.price.toFixed(2).replace(".", ",")}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add meal modal */}
      {showAddModal && selectionData && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-3xl max-h-[70vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-base">Escolha o prato</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              {selectionData.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setPendingItem(item);
                    setShowAddModal(false);
                    setShowTimeModal(true);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-primary-200 transition-colors text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 opacity-80 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.category}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    R$ {item.price.toFixed(2).replace(".", ",")}
                  </span>
                </button>
              ))}
              <div className="pt-2">
                <Link
                  href="/"
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm text-primary-600 font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar de outro restaurante
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Time picker modal */}
      {showTimeModal && pendingItem && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-3xl">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Horário de entrega</h3>
                <p className="text-xs text-gray-500 mt-0.5">{pendingItem.name}</p>
              </div>
              <button onClick={() => { setShowTimeModal(false); setPendingItem(null); }} className="text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((time) => (
                <button
                  key={time}
                  onClick={() => assignMeal(pendingItem, time)}
                  className="py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom checkout bar */}
      {mealCount > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-4 safe-bottom z-40">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-gray-500">
                {mealCount} {mealCount === 1 ? "refeição" : "refeições"} programadas
              </p>
              <p className="text-lg font-bold text-gray-900">
                R$ {totalOriginal.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-primary-600 font-medium">
                Economize {discount}%
              </p>
              <p className="text-sm font-bold text-primary-600">
                - R$ {(totalOriginal * discount / 100).toFixed(2).replace(".", ",")}
              </p>
            </div>
          </div>
          <button
            onClick={goToCheckout}
            className="w-full bg-primary-600 text-white rounded-xl py-3.5 font-semibold text-sm active:bg-primary-700 transition-colors flex items-center justify-center gap-2"
          >
            Ir para pagamento
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
