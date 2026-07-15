"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";

import { verifySession } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { createSession, deleteSession } from "@/lib/auth/session";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

const avatarUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .max(2048)
  .optional()
  .or(z.literal(""));

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain a letter")
    .regex(/[0-9]/, "Password must contain a number"),
  avatarUrl: avatarUrlSchema,
});

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export type AuthFormState = {
  errors?: Record<string, string>;
  message?: string;
};

export async function registerAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    avatarUrl: formData.get("avatarUrl"),
  });

  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    return {
      errors: Object.fromEntries(
        Object.entries(flat)
          .filter(([, v]) => v && v.length > 0)
          .map(([k, v]) => [k, v![0]])
      ),
    };
  }

  const { name, email, password, avatarUrl } = parsed.data;

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email));

  if (existing) {
    return { errors: { email: "An account with this email already exists" } };
  }

  const passwordHash = await hashPassword(password);

  // First registered user becomes admin; everyone after is staff.
  const [anyUser] = await db.select({ id: users.id }).from(users).limit(1);
  const role = anyUser ? "staff" : "admin";

  const [user] = await db
    .insert(users)
    .values({ name, email, passwordHash, role, avatarUrl: avatarUrl || null })
    .returning();

  await createSession({
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
  });

  redirect("/dashboard");
}

export async function loginAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    return {
      errors: Object.fromEntries(
        Object.entries(flat)
          .filter(([, v]) => v && v.length > 0)
          .map(([k, v]) => [k, v![0]])
      ),
    };
  }

  const { email, password } = parsed.data;

  const [user] = await db.select().from(users).where(eq(users.email, email));

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { message: "Invalid email or password" };
  }

  await createSession({
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}

export type AvatarFormState = {
  error?: string;
  message?: string;
};

export async function updateAvatarAction(
  _prevState: AvatarFormState,
  formData: FormData
): Promise<AvatarFormState> {
  const session = await verifySession();

  const parsed = avatarUrlSchema.safeParse(formData.get("avatarUrl"));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a valid URL" };
  }

  const avatarUrl = parsed.data || null;

  const [user] = await db
    .update(users)
    .set({ avatarUrl })
    .where(eq(users.id, session.userId))
    .returning();

  await createSession({
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
  });

  return { message: "Avatar updated." };
}
