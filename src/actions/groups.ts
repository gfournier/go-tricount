"use server";

import { nanoid } from "nanoid";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { groups, members } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function createGroup(formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  const memberNamesRaw = formData.get("members") as string;

  if (!name) throw new Error("Group name is required");

  const memberNames = memberNamesRaw
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

  if (memberNames.length < 2) throw new Error("At least 2 members are required");

  const groupId = nanoid(10);

  // Insert group
  await db().insert(groups).values({ id: groupId, name });

  // Insert members
  await db().insert(members).values(
    memberNames.map((n) => ({ id: nanoid(10), groupId, name: n }))
  );

  redirect(`/groups/${groupId}`);
}

export async function addMember(groupId: string, formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  if (!name) throw new Error("Member name is required");

  await db().insert(members).values({ id: nanoid(10), groupId, name });
  revalidatePath(`/groups/${groupId}`);
}

export async function getGroupById(id: string) {
  const result = await db().select().from(groups).where(eq(groups.id, id)).limit(1);
  return result[0] ?? null;
}
