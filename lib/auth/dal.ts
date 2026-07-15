import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import type { User } from "@/lib/db/schema";

import { getSession } from "./session";

export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session?.userId) {
    redirect("/login");
  }
  return session;
});

export async function requireRole(role: User["role"]) {
  const session = await verifySession();
  if (session.role !== role) {
    redirect("/dashboard");
  }
  return session;
}
