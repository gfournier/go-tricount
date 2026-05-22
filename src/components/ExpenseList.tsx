"use client";

import { useState } from "react";
import { Trash2, Receipt } from "lucide-react";
import { deleteExpense } from "@/actions/expenses";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/balances";
import type { ExpenseWithDetails } from "@/db/queries/expenses";

interface ExpenseListProps {
  expenses: ExpenseWithDetails[];
  groupId: string;
}

export function ExpenseList({ expenses, groupId }: ExpenseListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (expenses.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <Receipt className="h-8 w-8 mx-auto mb-2 opacity-40" />
        <p className="text-sm">No expenses yet</p>
      </div>
    );
  }

  async function handleDelete(expenseId: string) {
    setDeletingId(expenseId);
    try {
      await deleteExpense(expenseId, groupId);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-2">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 hover:bg-gray-100 transition-colors"
        >
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 truncate">{expense.description}</p>
            <p className="text-xs text-gray-500 mt-0.5">
              Paid by <span className="font-medium text-indigo-600">{expense.paidBy?.name}</span>
              {" · "}
              split among {expense.splits.length} (
              {expense.splits.map((s) => s.memberName).join(", ")})
            </p>
          </div>
          <div className="ml-4 flex items-center gap-3 flex-shrink-0">
            <span className="font-semibold text-gray-900">{formatCurrency(expense.amount)}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(expense.id)}
              disabled={deletingId === expense.id}
              className="h-7 w-7 text-gray-400 hover:text-red-500"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
