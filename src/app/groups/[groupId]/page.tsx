import { notFound } from "next/navigation";
import Link from "next/link";
import { getGroupWithMembers } from "@/db/queries/groups";
import { getExpensesWithSplits } from "@/db/queries/expenses";
import { computeNetBalances, computeSettlements, formatCurrency } from "@/lib/balances";
import { GroupHeader } from "@/components/GroupHeader";
import { MemberList } from "@/components/MemberList";
import { ExpenseList } from "@/components/ExpenseList";
import { BalanceSummary } from "@/components/BalanceSummary";
import { SettlementPlan } from "@/components/SettlementPlan";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users, Receipt, BarChart3 } from "lucide-react";

interface Props {
  params: Promise<{ groupId: string }>;
}

export default async function GroupPage({ params }: Props) {
  const { groupId } = await params;

  const group = await getGroupWithMembers(groupId);
  if (!group) notFound();

  const expenses = await getExpensesWithSplits(groupId);
  const balances = computeNetBalances(group.members, expenses);
  const settlements = computeSettlements(balances);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <GroupHeader
            name={group.name}
            groupId={group.id}
            memberCount={group.members.length}
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* Summary banner */}
        {expenses.length > 0 && (
          <div className="rounded-xl bg-indigo-600 text-white px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-indigo-200 text-xs font-medium uppercase tracking-wide">Total spent</p>
              <p className="text-2xl font-bold">{formatCurrency(totalSpent)}</p>
            </div>
            <div className="text-right">
              <p className="text-indigo-200 text-xs font-medium uppercase tracking-wide">Expenses</p>
              <p className="text-2xl font-bold">{expenses.length}</p>
            </div>
          </div>
        )}

        {/* Members */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4 text-indigo-600" />
              Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MemberList members={group.members} groupId={group.id} />
          </CardContent>
        </Card>

        {/* Expenses */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Receipt className="h-4 w-4 text-indigo-600" />
                Expenses
              </CardTitle>
              {group.members.length >= 2 && (
                <Link href={`/groups/${groupId}/expenses/new`}>
                  <Button size="sm" className="gap-1">
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </Button>
                </Link>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <ExpenseList expenses={expenses} groupId={groupId} />
          </CardContent>
        </Card>

        {/* Balances */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-indigo-600" />
              Balances
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BalanceSummary balances={balances} />
            {expenses.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                  Settlement plan
                </p>
                <SettlementPlan transfers={settlements} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
