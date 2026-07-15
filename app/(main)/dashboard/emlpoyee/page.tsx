import Link from "next/link";
import { Trash2, Pencil } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { verifySession } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { employees } from "@/lib/db/schema";

import { deleteEmployee } from "./actions";

export const dynamic = "force-dynamic";

export default async function EmployeePage() {
  const session = await verifySession();
  const isAdmin = session.role === "admin";

  const rows = await db.select().from(employees).orderBy(employees.id);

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

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Department</TableHead>
            {isAdmin && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={isAdmin ? 5 : 4}
                className="text-center text-muted-foreground"
              >
                No employees yet.
              </TableCell>
            </TableRow>
          )}
          {rows.map((employee) => (
            <TableRow key={employee.id}>
              <TableCell>
                {employee.firstName} {employee.lastName}
              </TableCell>
              <TableCell>{employee.email}</TableCell>
              <TableCell>{employee.position}</TableCell>
              <TableCell>{employee.department}</TableCell>
              {isAdmin && (
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/dashboard/emlpoyee/${employee.id}/edit`}
                      className={buttonVariants({ size: "icon-sm", variant: "outline" })}
                    >
                      <Pencil />
                    </Link>
                    <form action={deleteEmployee}>
                      <input type="hidden" name="id" value={employee.id} />
                      <Button type="submit" size="icon-sm" variant="destructive">
                        <Trash2 />
                      </Button>
                    </form>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
