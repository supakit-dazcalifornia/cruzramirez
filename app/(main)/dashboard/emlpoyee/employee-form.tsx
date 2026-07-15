"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Employee } from "@/lib/db/schema";

import type { EmployeeFormState } from "./actions";

export function EmployeeForm({
  action,
  employee,
}: {
  action: (state: EmployeeFormState, formData: FormData) => Promise<EmployeeFormState>;
  employee?: Employee;
}) {
  const [state, formAction, pending] = useActionState<EmployeeFormState, FormData>(
    action,
    {}
  );

  return (
    <form action={formAction} className="flex flex-col gap-5 max-w-md">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="firstName">First name</Label>
        <Input
          id="firstName"
          name="firstName"
          defaultValue={employee?.firstName}
          aria-invalid={!!state.errors?.firstName}
        />
        {state.errors?.firstName && (
          <p className="text-xs text-destructive">{state.errors.firstName}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lastName">Last name</Label>
        <Input
          id="lastName"
          name="lastName"
          defaultValue={employee?.lastName}
          aria-invalid={!!state.errors?.lastName}
        />
        {state.errors?.lastName && (
          <p className="text-xs text-destructive">{state.errors.lastName}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={employee?.email}
          aria-invalid={!!state.errors?.email}
        />
        {state.errors?.email && (
          <p className="text-xs text-destructive">{state.errors.email}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="position">Position</Label>
        <Input
          id="position"
          name="position"
          defaultValue={employee?.position}
          aria-invalid={!!state.errors?.position}
        />
        {state.errors?.position && (
          <p className="text-xs text-destructive">{state.errors.position}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="department">Department</Label>
        <Input
          id="department"
          name="department"
          defaultValue={employee?.department}
          aria-invalid={!!state.errors?.department}
        />
        {state.errors?.department && (
          <p className="text-xs text-destructive">{state.errors.department}</p>
        )}
      </div>

      {state.message && <p className="text-sm text-destructive">{state.message}</p>}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : employee ? "Save changes" : "Create employee"}
      </Button>
    </form>
  );
}
