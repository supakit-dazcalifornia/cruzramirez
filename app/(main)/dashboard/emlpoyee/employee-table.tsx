"use client";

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
import type { Employee } from "@/lib/db/schema";
import { ALL_DEPARTMENTS, useEmployeeFilterStore } from "@/lib/stores/employee-filter-store";

import { deleteEmployee } from "./actions";

export function EmployeeTable({
  employees,
  isAdmin,
}: {
  employees: Employee[];
  isAdmin: boolean;
}) {
  const search = useEmployeeFilterStore((state) => state.search);
  const department = useEmployeeFilterStore((state) => state.department);

  const query = search.trim().toLowerCase();
  const rows = employees.filter((employee) => {
    const matchesDepartment =
      department === ALL_DEPARTMENTS || employee.department === department;
    const matchesSearch =
      query === "" ||
      `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(query) ||
      employee.email.toLowerCase().includes(query);
    return matchesDepartment && matchesSearch;
  });

  return (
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
            <TableCell colSpan={isAdmin ? 5 : 4} className="text-center text-muted-foreground">
              {employees.length === 0 ? "No employees yet." : "No employees match your filters."}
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
  );
}
