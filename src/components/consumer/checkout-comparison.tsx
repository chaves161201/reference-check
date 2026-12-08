"use client";

import { Check, CreditCard, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CheckoutComparisonProps {
  totalOriginal: number;
  discountPercentage: number;
  mealCount: number;
  onSelect: (mode: "prepaid" | "individual") => void;
  selected?: "prepaid" | "individual";
}

function formatPrice(cents: number) {
  return `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;
}

function CheckoutComparison({
  totalOriginal,
  discountPercentage,
  mealCount,
  onSelect,
  selected,
}: CheckoutComparisonProps) {
  const savings = Math.round(totalOriginal * (discountPercentage / 100));
  const finalPrepaid = totalOriginal - savings;

  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-gray-900">Como prefere pagar?</h3>

      <div
        onClick={() => onSelect("prepaid")}
        className={`relative rounded-2xl border-2 p-4 cursor-pointer transition-all ${
          selected === "prepaid"
            ? "border-green-500 bg-green-50/50 shadow-sm"
            : "border-gray-200 hover:border-green-300"
        }`}
      >
        {selected === "prepaid" && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Pagamento Antecipado</p>
            <p className="text-xs text-green-600 font-medium">
              Economize {formatPrice(savings)}
            </p>
          </div>
        </div>
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>{mealCount} refeicoes</span>
            <span className="line-through">{formatPrice(totalOriginal)}</span>
          </div>
          <div className="flex justify-between text-green-600 font-medium">
            <span>Desconto {discountPercentage}%</span>
            <span>-{formatPrice(savings)}</span>
          </div>
          <div className="pt-1.5 border-t border-gray-100 flex justify-between">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-lg text-green-700">
              {formatPrice(finalPrepaid)}
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Pague agora e garanta o desconto</p>
      </div>

      <div
        onClick={() => onSelect("individual")}
        className={`relative rounded-2xl border-2 p-4 cursor-pointer transition-all ${
          selected === "individual"
            ? "border-green-500 bg-green-50/50 shadow-sm"
            : "border-gray-200 hover:border-gray-300"
        }`}
      >
        {selected === "individual" && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Pagamento Individual</p>
            <p className="text-xs text-gray-500">Cobrado 24h antes de cada entrega</p>
          </div>
        </div>
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>{mealCount} refeicoes</span>
            <span>{formatPrice(totalOriginal)}</span>
          </div>
          <div className="pt-1.5 border-t border-gray-100 flex justify-between">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-lg text-gray-900">
              {formatPrice(totalOriginal)}
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Cada refeicao e cobrada individualmente
        </p>
      </div>
    </div>
  );
}

export { CheckoutComparison };
