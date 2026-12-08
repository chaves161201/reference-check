"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Check, Clock, CreditCard, Wallet, Shield, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface MealSlot {
  restaurantId: string;
  restaurantName: string;
  restaurantSlug: string;
  menuItemId: string;
  menuItemName: string;
  unitId: string;
  scheduledTime: string;
  price: number;
  category: string;
}

interface CheckoutData {
  meals: Record<string, MealSlot>;
  totalOriginal: number;
  discount: number;
  restaurantId: string;
  restaurantName: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [data, setData] = useState<CheckoutData | null>(null);
  const [paymentMode, setPaymentMode] = useState<"prepaid" | "individual" | null>(null);
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("checkoutData");
    if (stored) setData(JSON.parse(stored));
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-sm">Nenhuma refeição para checkout</p>
          <Link href="/calendario" className="text-primary-600 text-sm font-medium mt-2 block">
            Voltar ao calendário
          </Link>
        </div>
      </div>
    );
  }

  const mealsArray = Object.entries(data.meals).sort(([a], [b]) => a.localeCompare(b));
  const totalOriginal = mealsArray.reduce((s, [, m]) => s + m.price, 0);
  const discountAmount = totalOriginal * (data.discount / 100);
  const totalFinal = paymentMode === "prepaid" ? totalOriginal - discountAmount : totalOriginal;

  const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  const handleConfirm = async () => {
    setProcessing(true);
    try {
      const items = mealsArray.map(([date, meal]) => ({
        restaurantId: meal.restaurantId,
        unitId: meal.unitId,
        menuItemId: meal.menuItemId,
        scheduledDate: date,
        scheduledTime: meal.scheduledTime,
        price: meal.price,
      }));

      const res = await fetch("/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "demo-user-id",
          paymentMode: paymentMode || "individual",
          items,
        }),
      });

      if (res.ok) {
        setConfirmed(true);
        sessionStorage.removeItem("checkoutData");
        sessionStorage.removeItem("calendarSelection");
      }
    } catch {
      // silently handle
    }
    setProcessing(false);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-6">
          <Check className="w-10 h-10 text-primary-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 text-center">Refeições programadas!</h1>
        <p className="text-sm text-gray-500 mt-2 text-center">
          Suas {mealsArray.length} refeições foram programadas com sucesso.
          {paymentMode === "prepaid" && " Você economizou R$ " + discountAmount.toFixed(2).replace(".", ",") + "!"}
        </p>
        <div className="mt-8 w-full space-y-3">
          <Link
            href="/minhas-refeicoes"
            className="block w-full bg-primary-600 text-white rounded-xl py-3.5 text-center font-semibold text-sm"
          >
            Ver minhas refeições
          </Link>
          <Link
            href="/"
            className="block w-full border border-gray-200 rounded-xl py-3.5 text-center font-medium text-sm text-gray-600"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="px-5 py-3 flex items-center gap-3">
          <Link href="/calendario" className="text-gray-400">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-base">Checkout</h1>
        </div>
      </header>

      {/* Order summary */}
      <section className="px-5 pt-6 pb-4">
        <h2 className="text-sm font-bold text-gray-900 mb-3">
          Resumo do pedido ({mealsArray.length} {mealsArray.length === 1 ? "refeição" : "refeições"})
        </h2>
        <div className="space-y-2">
          {mealsArray.map(([date, meal]) => {
            const d = new Date(date + "T12:00:00");
            return (
              <div key={date} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex flex-col items-center justify-center shrink-0">
                  <span className="text-xs font-bold">{d.getDate()}</span>
                  <span className="text-[8px] uppercase">{DAY_NAMES[d.getDay()]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{meal.menuItemName}</p>
                  <p className="text-xs text-gray-500">
                    {meal.restaurantName} · {meal.scheduledTime}
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  R$ {meal.price.toFixed(2).replace(".", ",")}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment mode selection */}
      <section className="px-5 pb-6">
        <h2 className="text-sm font-bold text-gray-900 mb-3">Escolha a forma de pagamento</h2>
        <div className="space-y-3">
          {/* Prepaid */}
          <button
            onClick={() => setPaymentMode("prepaid")}
            className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
              paymentMode === "prepaid"
                ? "border-primary-500 bg-primary-50/50"
                : "border-gray-100"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                paymentMode === "prepaid" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-400"
              }`}>
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-gray-900">Pagamento Antecipado</h3>
                  <span className="text-[10px] font-bold text-white bg-primary-600 px-2 py-0.5 rounded-full">
                    RECOMENDADO
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Pague todas as refeições agora e economize {data.discount}%
                </p>
                <div className="mt-3 bg-white rounded-xl p-3 border border-gray-100">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Subtotal</span>
                    <span>R$ {totalOriginal.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between text-xs text-primary-600 font-medium mt-1">
                    <span>Desconto ({data.discount}%)</span>
                    <span>- R$ {discountAmount.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-900 mt-2 pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span>R$ {(totalOriginal - discountAmount).toFixed(2).replace(".", ",")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <Shield className="w-3.5 h-3.5 text-primary-600" />
                  <span className="text-[10px] text-primary-600 font-medium">
                    Economia de R$ {discountAmount.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* Individual */}
          <button
            onClick={() => setPaymentMode("individual")}
            className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
              paymentMode === "individual"
                ? "border-primary-500 bg-primary-50/50"
                : "border-gray-100"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                paymentMode === "individual" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-400"
              }`}>
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm text-gray-900">Pagamento Individual</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Cada refeição é cobrada 24h antes da entrega
                </p>
                <div className="mt-3 bg-white rounded-xl p-3 border border-gray-100">
                  <div className="flex justify-between text-sm font-bold text-gray-900">
                    <span>Total</span>
                    <span>R$ {totalOriginal.toFixed(2).replace(".", ",")}</span>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 mt-2">Sem desconto nesta modalidade</p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Comparison highlight */}
      {paymentMode === "prepaid" && (
        <section className="px-5 pb-6">
          <div className="bg-primary-50 rounded-2xl p-4 text-center">
            <p className="text-sm font-bold text-primary-800">
              Você está economizando R$ {discountAmount.toFixed(2).replace(".", ",")}
            </p>
            <p className="text-xs text-primary-600 mt-0.5">
              pagando antecipado suas {mealsArray.length} refeições
            </p>
          </div>
        </section>
      )}

      {/* Confirm button */}
      {paymentMode && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-4 safe-bottom z-40">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">Total a pagar</span>
            <span className="text-xl font-bold text-gray-900">
              R$ {totalFinal.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <button
            onClick={handleConfirm}
            disabled={processing}
            className="w-full bg-primary-600 text-white rounded-xl py-3.5 font-semibold text-sm active:bg-primary-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {processing ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Confirmar programação
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
          <p className="text-[10px] text-gray-400 text-center mt-2">
            Simulação demonstrativa. Nenhuma cobrança real será realizada.
          </p>
        </div>
      )}
    </div>
  );
}
