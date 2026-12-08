"use client";

import { Wallet, ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface WalletBalance {
  restaurantName: string;
  amount: number;
}

interface WalletTransaction {
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
}

interface CreditWalletProps {
  balances: WalletBalance[];
  transactions: WalletTransaction[];
}

function formatPrice(cents: number) {
  return `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;
}

function CreditWallet({ balances, transactions }: CreditWalletProps) {
  const total = balances.reduce((s, b) => s + b.amount, 0);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <Wallet className="w-5 h-5 opacity-80" />
          <span className="text-sm font-medium opacity-80">Saldo disponivel</span>
        </div>
        <p className="text-3xl font-bold">{formatPrice(total)}</p>
        {balances.length > 0 && (
          <div className="mt-4 space-y-1.5">
            {balances.map((b) => (
              <div key={b.restaurantName} className="flex justify-between text-sm opacity-80">
                <span>{b.restaurantName}</span>
                <span>{formatPrice(b.amount)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {transactions.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Movimentacoes</h4>
          <div className="space-y-2">
            {transactions.map((tx, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2.5 px-3 bg-white rounded-xl border border-gray-100"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    tx.type === "credit" ? "bg-green-50" : "bg-red-50"
                  }`}
                >
                  {tx.type === "credit" ? (
                    <ArrowDownLeft className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">{tx.description}</p>
                  <p className="text-xs text-gray-400">{tx.date}</p>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    tx.type === "credit" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {tx.type === "credit" ? "+" : "-"}
                  {formatPrice(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export { CreditWallet };
export type { WalletBalance, WalletTransaction };
