import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { verifySession } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { employees } from "@/lib/db/schema";

import { EmployeeFilters } from "./employee-filters";
import { EmployeeTable } from "./employee-table";

export const dynamic = "force-dynamic";

export default async function EmployeePage() {
  const session = await verifySession();
  const isAdmin = session.role === "admin";

  const rows = await db.select().from(employees).orderBy(employees.id);
  const departments = [...new Set(rows.map((employee) => employee.department))].sort();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="text-muted-foreground">Manage your employee records.</p>
        </div>
        {isAdmin && (
          <Link href="/dashboard/emlpoyee/new" className={buttonVariants()}>
            Add employee
          </Link>
        )}
      </div>

      <EmployeeFilters departments={departments} />
      <EmployeeTable employees={rows} isAdmin={isAdmin} />
    </div>
  );
}
