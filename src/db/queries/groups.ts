import { eq } from "drizzle-orm";
import { db } from "../index";
import { groups, members } from "../schema";

export async function getGroup(id: string) {
  const result = await db().select().from(groups).where(eq(groups.id, id)).limit(1);
  return result[0] ?? null;
}

export async function getGroupWithMembers(id: string) {
  const group = await getGroup(id);
  if (!group) return null;

  const groupMembers = await db()
    .select()
    .from(members)
    .where(eq(members.groupId, id))
    .orderBy(members.createdAt);

  return { ...group, members: groupMembers };
}
