"use client";

import { useRef, useState } from "react";
import { UserPlus } from "lucide-react";
import { addMember } from "@/actions/groups";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Member } from "@/db/schema";

interface MemberListProps {
  members: Member[];
  groupId: string;
}

export function MemberList({ members, groupId }: MemberListProps) {
  const [adding, setAdding] = useState(false);
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    try {
      await addMember(groupId, formData);
      formRef.current?.reset();
      setAdding(false);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {members.map((m) => (
          <span
            key={m.id}
            className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 border border-indigo-100"
          >
            {m.name}
          </span>
        ))}
      </div>

      {adding ? (
        <form ref={formRef} action={handleSubmit} className="flex gap-2">
          <Input name="name" placeholder="Member name" className="max-w-xs" autoFocus required />
          <Button type="submit" size="sm" disabled={pending}>
            {pending ? "Adding…" : "Add"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setAdding(false)}
          >
            Cancel
          </Button>
        </form>
      ) : (
        <Button variant="outline" size="sm" onClick={() => setAdding(true)} className="gap-1">
          <UserPlus className="h-4 w-4" />
          Add member
        </Button>
      )}
    </div>
  );
}
