import { notFound } from "next/navigation";
import Link from "next/link";
import { getGroupWithMembers } from "@/db/queries/groups";
import { ExpenseForm } from "@/components/ExpenseForm";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ groupId: string }>;
}

export default async function NewExpensePage({ params }: Props) {
  const { groupId } = await params;
  const group = await getGroupWithMembers(groupId);
  if (!group) notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Link href={`/groups/${groupId}`}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Add expense</h1>
            <p className="text-sm text-gray-500">{group.name}</p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">New expense</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpenseForm groupId={groupId} members={group.members} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
