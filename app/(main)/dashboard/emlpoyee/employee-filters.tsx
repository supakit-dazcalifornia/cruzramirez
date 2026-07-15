"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_DEPARTMENTS, useEmployeeFilterStore } from "@/lib/stores/employee-filter-store";

export function EmployeeFilters({ departments }: { departments: string[] }) {
  const search = useEmployeeFilterStore((state) => state.search);
  const department = useEmployeeFilterStore((state) => state.department);
  const setSearch = useEmployeeFilterStore((state) => state.setSearch);
  const setDepartment = useEmployeeFilterStore((state) => state.setDepartment);

  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="pl-6"
        />
      </div>

      <Select value={department} onValueChange={(value) => setDepartment(value as string)}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_DEPARTMENTS}>All departments</SelectItem>
          {departments.map((dept) => (
            <SelectItem key={dept} value={dept}>
              {dept}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
