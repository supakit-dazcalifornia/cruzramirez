"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireRole } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { employees } from "@/lib/db/schema";

const employeeSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Enter a valid email"),
  position: z.string().trim().min(1, "Position is required"),
  department: z.string().trim().min(1, "Department is required"),
});

export type EmployeeFormState = {
  errors?: Partial<Record<keyof z.infer<typeof employeeSchema>, string>>;
  message?: string;
};

function parseForm(formData: FormData) {
  return employeeSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    position: formData.get("position"),
    department: formData.get("department"),
  });
}

function fieldErrors(result: z.ZodError<z.infer<typeof employeeSchema>>) {
  const flat = result.flatten().fieldErrors;
  return Object.fromEntries(
    Object.entries(flat)
      .filter(([, v]) => v && v.length > 0)
      .map(([k, v]) => [k, v![0]])
  );
}

export async function createEmployee(
  _prevState: EmployeeFormState,
  formData: FormData
): Promise<EmployeeFormState> {
  await requireRole("admin");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error) };
  }

  try {
    await db.insert(employees).values(parsed.data);
  } catch {
    return { message: "Could not create employee. Email may already be in use." };
  }

  redirect("/dashboard/emlpoyee");
}

export async function updateEmployee(
  id: number,
  _prevState: EmployeeFormState,
  formData: FormData
): Promise<EmployeeFormState> {
  await requireRole("admin");

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error) };
  }

  try {
    await db.update(employees).set(parsed.data).where(eq(employees.id, id));
  } catch {
    return { message: "Could not update employee. Email may already be in use." };
  }

  redirect("/dashboard/emlpoyee");
}

export async function deleteEmployee(formData: FormData) {
  await requireRole("admin");

  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;

  await db.delete(employees).where(eq(employees.id, id));
  redirect("/dashboard/emlpoyee");
}
