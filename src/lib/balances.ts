import type { Member } from "@/db/schema";
import type { ExpenseWithDetails } from "@/db/queries/expenses";

export type Balance = {
  memberId: string;
  name: string;
  net: number; // in cents; positive = is owed money, negative = owes money
};

export type Transfer = {
  fromId: string;
  from: string;
  toId: string;
  to: string;
  amount: number; // in cents
};

/**
 * Compute net balance for each member.
 * net = total_paid - total_owed
 */
export function computeNetBalances(
  members: Member[],
  expenses: ExpenseWithDetails[]
): Balance[] {
  const net = new Map<string, number>();
  for (const m of members) net.set(m.id, 0);

  for (const expense of expenses) {
    const splitCount = expense.splits.length;
    if (splitCount === 0) continue;

    const share = Math.floor(expense.amount / splitCount);
    const remainder = expense.amount % splitCount;

    // Payer receives full credit
    net.set(expense.paidById, (net.get(expense.paidById) ?? 0) + expense.amount);

    // Each split participant is debited their share
    expense.splits.forEach((split, i) => {
      // Distribute remainder cents to the first participants
      const memberShare = share + (i < remainder ? 1 : 0);
      net.set(split.memberId, (net.get(split.memberId) ?? 0) - memberShare);
    });
  }

  return members.map((m) => ({
    memberId: m.id,
    name: m.name,
    net: net.get(m.id) ?? 0,
  }));
}

/**
 * Compute the minimal set of transfers to settle all debts.
 * Uses a greedy algorithm: match largest debtor with largest creditor.
 * O(n log n), gives optimal or near-optimal results for small groups.
 */
export function computeSettlements(balances: Balance[]): Transfer[] {
  const creditors = balances
    .filter((b) => b.net > 0)
    .map((b) => ({ ...b }))
    .sort((a, b) => b.net - a.net);

  const debtors = balances
    .filter((b) => b.net < 0)
    .map((b) => ({ ...b }))
    .sort((a, b) => a.net - b.net);

  const transfers: Transfer[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(-debtor.net, creditor.net);

    if (amount > 0) {
      transfers.push({
        fromId: debtor.memberId,
        from: debtor.name,
        toId: creditor.memberId,
        to: creditor.name,
        amount,
      });
    }

    debtor.net += amount;
    creditor.net -= amount;

    if (debtor.net === 0) i++;
    if (creditor.net === 0) j++;
  }

  return transfers;
}

/** Format cents as a currency string, e.g. 1250 → "$12.50" */
export function formatCurrency(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}
