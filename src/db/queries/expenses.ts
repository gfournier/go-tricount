import { eq } from "drizzle-orm";
import { db } from "../index";
import { expenses, expenseSplits, members } from "../schema";
import type { Member } from "../schema";

export type ExpenseWithDetails = {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  paidById: string;
  createdAt: Date;
  paidBy: Member;
  splits: { memberId: string; memberName: string }[];
};

export async function getExpensesWithSplits(groupId: string): Promise<ExpenseWithDetails[]> {
  // Fetch all expenses for the group
  const expenseRows = await db()
    .select()
    .from(expenses)
    .where(eq(expenses.groupId, groupId))
    .orderBy(expenses.createdAt);

  if (expenseRows.length === 0) return [];

  // Fetch all members in the group for lookup
  const memberRows = await db()
    .select()
    .from(members)
    .where(eq(members.groupId, groupId));

  const memberMap = new Map(memberRows.map((m) => [m.id, m]));

  // Fetch all splits for these expenses
  const expenseIds = expenseRows.map((e) => e.id);
  const allSplits: { expenseId: string; memberId: string }[] = [];
  for (const expenseId of expenseIds) {
    const splits = await db()
      .select()
      .from(expenseSplits)
      .where(eq(expenseSplits.expenseId, expenseId));
    allSplits.push(...splits.map((s) => ({ expenseId: s.expenseId, memberId: s.memberId })));
  }

  // Group splits by expense ID
  const splitsByExpense = new Map<string, { memberId: string; memberName: string }[]>();
  for (const split of allSplits) {
    if (!splitsByExpense.has(split.expenseId)) {
      splitsByExpense.set(split.expenseId, []);
    }
    const member = memberMap.get(split.memberId);
    splitsByExpense.get(split.expenseId)!.push({
      memberId: split.memberId,
      memberName: member?.name ?? "Unknown",
    });
  }

  return expenseRows.map((expense) => ({
    ...expense,
    paidBy: memberMap.get(expense.paidById)!,
    splits: splitsByExpense.get(expense.id) ?? [],
  }));
}
