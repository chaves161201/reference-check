"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays, Clock, Trash2, Pencil, Plus, ChevronRight } from "lucide-react";

export interface MealSlot {
  restaurantId: string;
  restaurantName: string;
  menuItemId: string;
  menuItemName: string;
  unitId: string;
  scheduledTime: string;
  price: number;
}

interface MealCalendarProps {
  meals: Record<string, MealSlot>;
  onChange: (meals: Record<string, MealSlot>) => void;
  onAddMeal: (date: string) => void;
  onEditMeal?: (date: string) => void;
}

const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
const DAY_NAMES_FULL = [
  "Domingo",
  "Segunda-feira",
  "Terca-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sabado",
];

function getNext7Days(): Date[] {
  const days: Date[] = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push(d);
  }
  return days;
}

function dateKey(d: Date) {
  return d.toISOString().split("T")[0];
}

function formatPrice(cents: number) {
  return `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;
}

function MealCalendar({ meals, onChange, onAddMeal, onEditMeal }: MealCalendarProps) {
  const days = useMemo(getNext7Days, []);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedDate = days[selectedIdx];
  const selectedKey = dateKey(selectedDate);
  const meal = meals[selectedKey];

  const totalMeals = Object.keys(meals).length;
  const totalPrice = Object.values(meals).reduce((s, m) => s + m.price, 0);

  function removeMeal(key: string) {
    const next = { ...meals };
    delete next[key];
    onChange(next);
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-green-600" />
            Suas refeicoes
          </h3>
          {totalMeals > 0 && (
            <span className="text-xs text-gray-500">
              {totalMeals} {totalMeals === 1 ? "refeicao" : "refeicoes"} · {formatPrice(totalPrice)}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
        {days.map((day, idx) => {
          const key = dateKey(day);
          const hasMeal = !!meals[key];
          const isSelected = idx === selectedIdx;
          const isToday = idx === 0;
          return (
            <button
              key={key}
              onClick={() => setSelectedIdx(idx)}
              className={`flex-shrink-0 w-14 py-2 rounded-xl text-center transition-all duration-150 ${
                isSelected
                  ? "bg-green-600 text-white shadow-sm"
                  : hasMeal
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100"
              }`}
            >
              <div className="text-[10px] font-medium uppercase">
                {isToday ? "Hoje" : DAY_NAMES[day.getDay()]}
              </div>
              <div className="text-lg font-bold mt-0.5">{day.getDate()}</div>
              {hasMeal && (
                <div
                  className={`w-1.5 h-1.5 rounded-full mx-auto mt-1 ${
                    isSelected ? "bg-white" : "bg-green-500"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="px-4 pb-4">
        <div className="text-sm text-gray-500 mb-3">
          {DAY_NAMES_FULL[selectedDate.getDay()]},{" "}
          {selectedDate.getDate()}/{String(selectedDate.getMonth() + 1).padStart(2, "0")}
        </div>

        {meal ? (
          <div className="bg-green-50 rounded-xl p-3.5 border border-green-100">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-green-700 uppercase tracking-wide">
                  {meal.restaurantName}
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-0.5 truncate">
                  {meal.menuItemName}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {meal.scheduledTime}
                  </span>
                  <span className="font-semibold text-gray-900">
                    {formatPrice(meal.price)}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 ml-2">
                {onEditMeal && (
                  <button
                    onClick={() => onEditMeal(selectedKey)}
                    className="p-1.5 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <Pencil className="w-4 h-4 text-green-600" />
                  </button>
                )}
                <button
                  onClick={() => removeMeal(selectedKey)}
                  className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => onAddMeal(selectedKey)}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-green-300 hover:text-green-600 hover:bg-green-50/50 transition-all"
          >
            <Plus className="w-4 h-4" />
            Adicionar refeicao
          </button>
        )}
      </div>

      {totalMeals > 0 && (
        <div className="border-t border-gray-100 px-4 py-3">
          <div className="space-y-2">
            {days.map((day) => {
              const key = dateKey(day);
              const m = meals[key];
              if (!m) return null;
              return (
                <div
                  key={key}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-gray-400 w-10 flex-shrink-0">
                      {DAY_NAMES[day.getDay()]} {day.getDate()}
                    </span>
                    <span className="text-gray-600 truncate">{m.restaurantName}</span>
                    <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />
                    <span className="text-gray-900 font-medium truncate">
                      {m.menuItemName}
                    </span>
                  </div>
                  <span className="text-gray-500 ml-2 flex-shrink-0">
                    {m.scheduledTime}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export { MealCalendar };
