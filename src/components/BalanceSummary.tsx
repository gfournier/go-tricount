import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatCurrency } from "@/lib/balances";
import type { Balance } from "@/lib/balances";

interface BalanceSummaryProps {
  balances: Balance[];
}

export function BalanceSummary({ balances }: BalanceSummaryProps) {
  if (balances.length === 0) {
    return <p className="text-sm text-gray-400 text-center py-4">No members yet</p>;
  }

  return (
    <div className="space-y-2">
      {balances.map((b) => (
        <div
          key={b.memberId}
          className="flex items-center justify-between rounded-lg px-4 py-2.5 border"
          style={{
            backgroundColor:
              b.net > 0 ? "#f0fdf4" : b.net < 0 ? "#fef2f2" : "#f9fafb",
            borderColor:
              b.net > 0 ? "#bbf7d0" : b.net < 0 ? "#fecaca" : "#e5e7eb",
          }}
        >
          <div className="flex items-center gap-2">
            {b.net > 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : b.net < 0 ? (
              <TrendingDown className="h-4 w-4 text-red-500" />
            ) : (
              <Minus className="h-4 w-4 text-gray-400" />
            )}
            <span className="font-medium text-gray-900">{b.name}</span>
          </div>
          <span
            className={`font-semibold text-sm ${
              b.net > 0
                ? "text-green-700"
                : b.net < 0
                ? "text-red-600"
                : "text-gray-500"
            }`}
          >
            {b.net === 0
              ? "settled"
              : b.net > 0
              ? `+${formatCurrency(b.net)}`
              : `-${formatCurrency(Math.abs(b.net))}`}
          </span>
        </div>
      ))}
    </div>
  );
}
