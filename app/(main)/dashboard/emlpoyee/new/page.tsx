import { requireRole } from "@/lib/auth/dal";

import { createEmployee } from "../actions";
import { EmployeeForm } from "../employee-form";

export default async function NewEmployeePage() {
  await requireRole("admin");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Add employee</h1>
        <p className="text-muted-foreground">Create a new employee record.</p>
      </div>
      <EmployeeForm action={createEmployee} />
    </div>
  );
}
