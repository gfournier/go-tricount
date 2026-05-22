"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createGroup } from "@/actions/groups";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, X, Users, ArrowRight, Receipt } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [groupName, setGroupName] = useState("");
  const [members, setMembers] = useState(["", ""]);
  const [joinId, setJoinId] = useState("");
  const [isPending, startTransition] = useTransition();

  function addMember() {
    setMembers([...members, ""]);
  }

  function removeMember(i: number) {
    if (members.length <= 2) return;
    setMembers(members.filter((_, idx) => idx !== i));
  }

  function updateMember(i: number, val: string) {
    const next = [...members];
    next[i] = val;
    setMembers(next);
  }

  function handleCreateGroup(e: React.FormEvent) {
    e.preventDefault();
    const validMembers = members.map((m) => m.trim()).filter(Boolean);
    if (validMembers.length < 2) {
      alert("Please add at least 2 members.");
      return;
    }
    const formData = new FormData();
    formData.set("name", groupName.trim());
    formData.set("members", validMembers.join(","));
    startTransition(() => createGroup(formData));
  }

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    const id = joinId.trim().split("/").pop() ?? joinId.trim();
    if (id) router.push(`/groups/${id}`);
  }

  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        {/* Hero */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 mb-4">
            <Receipt className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Tricount</h1>
          <p className="text-gray-500 mt-1">Split expenses with friends, effortlessly.</p>
        </div>

        {/* Create Group */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-600" />
              Create a new group
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Group name</label>
                <Input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Weekend trip, Roommates, Project…"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Members</label>
                <div className="space-y-2">
                  {members.map((m, i) => (
                    <div key={i} className="flex gap-2">
                      <Input
                        value={m}
                        onChange={(e) => updateMember(i, e.target.value)}
                        placeholder={`Member ${i + 1}`}
                      />
                      {members.length > 2 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeMember(i)}
                          className="flex-shrink-0 text-gray-400 hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={addMember}
                  className="gap-1 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                >
                  <Plus className="h-4 w-4" />
                  Add member
                </Button>
              </div>

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Creating…" : "Create group"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Join Group */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-gray-400" />
              Join an existing group
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleJoin} className="flex gap-2">
              <Input
                value={joinId}
                onChange={(e) => setJoinId(e.target.value)}
                placeholder="Paste group link or ID…"
                className="flex-1"
                required
              />
              <Button type="submit" variant="outline">
                Go
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
