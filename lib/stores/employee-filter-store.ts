import { create } from "zustand";

type EmployeeFilterState = {
  search: string;
  department: string;
  setSearch: (search: string) => void;
  setDepartment: (department: string) => void;
  reset: () => void;
};

export const ALL_DEPARTMENTS = "all";

export const useEmployeeFilterStore = create<EmployeeFilterState>((set) => ({
  search: "",
  department: ALL_DEPARTMENTS,
  setSearch: (search) => set({ search }),
  setDepartment: (department) => set({ department }),
  reset: () => set({ search: "", department: ALL_DEPARTMENTS }),
}));
