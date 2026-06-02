import { create } from 'zustand';
import { Employee } from '@/types';
import { employeesApi } from '@/lib/api';

interface EmployeeStore {
  employees: Employee[];
  selectedEmployee: Employee | null;
  isLoading: boolean;
  error: string | null;
  // API-connected actions
  fetchEmployees: (params?: Record<string, string>) => Promise<void>;
  createEmployee: (data: any) => Promise<boolean>;
  updateEmployee: (id: string, data: any) => Promise<boolean>;
  removeEmployee: (id: string) => Promise<boolean>;
  // Local state actions
  setEmployees: (employees: Employee[]) => void;
  setSelectedEmployee: (employee: Employee | null) => void;
  addEmployee: (employee: Employee) => void;
  deleteEmployee: (id: string) => void;
  getEmployeeById: (id: string) => Employee | undefined;
  clearError: () => void;
}

export const useEmployeeStore = create<EmployeeStore>((set, get) => ({
  employees: [],
  selectedEmployee: null,
  isLoading: false,
  error: null,

  // ─── API Actions ───────────────────────────────────────────────
  fetchEmployees: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const res = await employeesApi.getAll(params);
      if (res.success && res.data) {
        set({ employees: res.data, isLoading: false });
      } else {
        set({ error: res.message || 'Failed to fetch employees', isLoading: false });
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch employees', isLoading: false });
    }
  },

  createEmployee: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await employeesApi.create(data);
      if (res.success && res.data) {
        set((state) => ({
          employees: [...state.employees, res.data],
          isLoading: false,
        }));
        return true;
      }
      set({ error: res.message || 'Failed to create employee', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  updateEmployee: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await employeesApi.update(id, data);
      if (res.success && res.data) {
        set((state) => ({
          employees: state.employees.map((e) => (e.id === id ? res.data : e)),
          isLoading: false,
        }));
        return true;
      }
      set({ error: res.message || 'Failed to update employee', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  removeEmployee: async (id) => {
    try {
      const res = await employeesApi.delete(id);
      if (res.success) {
        set((state) => ({
          employees: state.employees.filter((e) => e.id !== id),
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  // ─── Local Actions ─────────────────────────────────────────────
  setEmployees: (employees) => set({ employees }),
  setSelectedEmployee: (employee) => set({ selectedEmployee: employee }),
  addEmployee: (employee) => set((state) => ({
    employees: [...state.employees, employee],
  })),
  deleteEmployee: (id) => set((state) => ({
    employees: state.employees.filter((e) => e.id !== id),
  })),
  getEmployeeById: (id) => {
    const { employees } = get();
    return employees.find((e) => e.id === id);
  },
  clearError: () => set({ error: null }),
}));
