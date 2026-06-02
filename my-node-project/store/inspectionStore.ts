import { create } from 'zustand';
import { InspectionRequest, RequestStatus } from '@/types';
import { inspectionsApi } from '@/lib/api';

interface InspectionStore {
  requests: InspectionRequest[];
  selectedRequest: InspectionRequest | null;
  isLoading: boolean;
  error: string | null;
  stats: {
    totalRequests: number;
    pendingRequests: number;
    approvedRequests: number;
    rejectedRequests: number;
    completedRequests: number;
  } | null;
  filters: {
    status?: RequestStatus;
    searchTerm?: string;
    dateRange?: [Date, Date];
  };
  // API-connected actions
  fetchRequests: (params?: Record<string, string>) => Promise<void>;
  fetchStats: () => Promise<void>;
  createRequest: (data: any) => Promise<boolean>;
  updateRequest: (id: string, data: any) => Promise<boolean>;
  reviewRequest: (id: string, data: { status: string; remarks?: string }) => Promise<boolean>;
  removeRequest: (id: string) => Promise<boolean>;
  // Local state actions
  setRequests: (requests: InspectionRequest[]) => void;
  setSelectedRequest: (request: InspectionRequest | null) => void;
  addRequest: (request: InspectionRequest) => void;
  deleteRequest: (id: string) => void;
  setFilters: (filters: InspectionStore['filters']) => void;
  resetFilters: () => void;
  clearError: () => void;
}

export const useInspectionStore = create<InspectionStore>((set, get) => ({
  requests: [],
  selectedRequest: null,
  isLoading: false,
  error: null,
  stats: null,
  filters: {},

  // ─── API Actions ───────────────────────────────────────────────
  fetchRequests: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const res = await inspectionsApi.getAll(params);
      if (res.success && res.data) {
        set({ requests: res.data, isLoading: false });
      } else {
        set({ error: res.message || 'Failed to fetch inspections', isLoading: false });
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch inspections', isLoading: false });
    }
  },

  fetchStats: async () => {
    try {
      const res = await inspectionsApi.getStats();
      if (res.success && res.data) {
        set({ stats: res.data });
      }
    } catch {
      // stats are non-critical
    }
  },

  createRequest: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await inspectionsApi.create(data);
      if (res.success && res.data) {
        set((state) => ({
          requests: [res.data, ...state.requests],
          isLoading: false,
        }));
        return true;
      }
      set({ error: res.message || 'Failed to create', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  updateRequest: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await inspectionsApi.update(id, data);
      if (res.success && res.data) {
        set((state) => ({
          requests: state.requests.map((r) => (r.id === id ? res.data : r)),
          isLoading: false,
        }));
        return true;
      }
      set({ error: res.message || 'Failed to update', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  reviewRequest: async (id, data) => {
    try {
      const res = await inspectionsApi.review(id, data);
      if (res.success && res.data) {
        set((state) => ({
          requests: state.requests.map((r) => (r.id === id ? res.data : r)),
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  removeRequest: async (id) => {
    try {
      const res = await inspectionsApi.delete(id);
      if (res.success) {
        set((state) => ({
          requests: state.requests.filter((r) => r.id !== id),
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  // ─── Local Actions (kept for backward compat) ────────────────
  setRequests: (requests) => set({ requests }),
  setSelectedRequest: (request) => set({ selectedRequest: request }),
  addRequest: (request) => set((state) => ({
    requests: [request, ...state.requests],
  })),
  deleteRequest: (id) => set((state) => ({
    requests: state.requests.filter((r) => r.id !== id),
  })),
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: {} }),
  clearError: () => set({ error: null }),
}));
