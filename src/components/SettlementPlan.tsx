import { ArrowRight, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/balances";
import type { Transfer } from "@/lib/balances";

interface SettlementPlanProps {
  transfers: Transfer[];
}

export function SettlementPlan({ transfers }: SettlementPlanProps) {
  if (transfers.length === 0) {
    return (
      <div className="flex items-center gap-2 justify-center py-4 text-green-600">
        <CheckCircle2 className="h-5 w-5" />
        <span className="text-sm font-medium">All settled up!</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {transfers.map((t, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-lg bg-amber-50 border border-amber-100 px-4 py-3"
        >
          <span className="font-medium text-gray-900">{t.from}</span>
          <ArrowRight className="h-4 w-4 text-amber-500 flex-shrink-0" />
          <span className="font-medium text-gray-900">{t.to}</span>
          <span className="ml-auto font-semibold text-amber-700">{formatCurrency(t.amount)}</span>
        </div>
      ))}
    </div>
  );
}
