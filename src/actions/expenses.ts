"use server";

import { nanoid } from "nanoid";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { expenses, expenseSplits } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function createExpense(formData: FormData) {
  const groupId = formData.get("groupId") as string;
  const description = (formData.get("description") as string)?.trim();
  const amountStr = formData.get("amount") as string;
  const paidById = formData.get("paidById") as string;
  const splitIds = (formData.get("splitAmong") as string)?.split(",").filter(Boolean) ?? [];

  if (!groupId || !description || !amountStr || !paidById || splitIds.length === 0) {
    throw new Error("All fields are required");
  }

  const amountCents = Math.round(parseFloat(amountStr) * 100);
  if (isNaN(amountCents) || amountCents <= 0) {
    throw new Error("Invalid amount");
  }

  const expenseId = nanoid(10);

  await db().insert(expenses).values({
    id: expenseId,
    groupId,
    description,
    amount: amountCents,
    paidById,
  });

  await db().insert(expenseSplits).values(
    splitIds.map((memberId) => ({ id: nanoid(10), expenseId, memberId }))
  );

  revalidatePath(`/groups/${groupId}`);
  redirect(`/groups/${groupId}`);
}

export async function deleteExpense(expenseId: string, groupId: string) {
  await db().delete(expenses).where(eq(expenses.id, expenseId));
  revalidatePath(`/groups/${groupId}`);
}
