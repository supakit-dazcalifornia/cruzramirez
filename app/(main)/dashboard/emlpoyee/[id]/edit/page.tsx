import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

import { requireRole } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { employees } from "@/lib/db/schema";

import { updateEmployee } from "../../actions";
import { EmployeeForm } from "../../employee-form";

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("admin");

  const { id } = await params;
  const employeeId = Number(id);
  if (!Number.isFinite(employeeId)) notFound();

  const [employee] = await db
    .select()
    .from(employees)
    .where(eq(employees.id, employeeId));

  if (!employee) notFound();

  const updateEmployeeWithId = updateEmployee.bind(null, employeeId);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Edit employee</h1>
        <p className="text-muted-foreground">Update {employee.firstName}&apos;s record.</p>
      </div>
      <EmployeeForm action={updateEmployeeWithId} employee={employee} />
    </div>
  );
}
