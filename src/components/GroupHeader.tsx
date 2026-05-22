"use client";

import { useState } from "react";
import { Copy, Check, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GroupHeaderProps {
  name: string;
  groupId: string;
  memberCount: number;
}

export function GroupHeader({ name, groupId, memberCount }: GroupHeaderProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/groups/${groupId}`
      : `/groups/${groupId}`;

  async function handleCopy() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
        <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
          <Users className="h-4 w-4" />
          <span>{memberCount} members</span>
        </div>
      </div>
      <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2">
        {copied ? (
          <>
            <Check className="h-4 w-4 text-green-600" />
            <span className="text-green-600">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Share link
          </>
        )}
      </Button>
    </div>
  );
}
