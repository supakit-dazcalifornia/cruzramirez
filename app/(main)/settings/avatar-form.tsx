"use client";

import { useActionState, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { updateAvatarAction, type AvatarFormState } from "@/app/(auth)/actions";

export function AvatarForm({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl: string | null;
}) {
  const [state, formAction, pending] = useActionState<AvatarFormState, FormData>(
    updateAvatarAction,
    {}
  );
  const [avatarUrlValue, setAvatarUrlValue] = useState(avatarUrl ?? "");

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <form action={formAction} className="flex flex-col gap-5 max-w-md">
      <div className="flex items-center gap-4">
        <Avatar size="lg">
          <AvatarImage src={avatarUrlValue || undefined} alt={name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Label htmlFor="avatarUrl">Avatar URL</Label>
          <Input
            id="avatarUrl"
            name="avatarUrl"
            type="url"
            value={avatarUrlValue}
            onChange={(e) => setAvatarUrlValue(e.target.value)}
            placeholder="https://example.com/avatar.png"
            aria-invalid={!!state.error}
          />
        </div>
      </div>

      {state.error && <p className="text-xs text-destructive">{state.error}</p>}
      {state.message && <p className="text-xs text-muted-foreground">{state.message}</p>}

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving..." : "Save avatar"}
      </Button>
    </form>
  );
}
