import { create } from 'zustand';
import { User, UserRole } from '@/types';
import { authApi, setTokens, clearTokens, getToken } from '@/lib/api';

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  setUser: (user: User) => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: { name: string; email: string; password: string; role?: string }) => Promise<boolean>;
  fetchProfile: () => Promise<void>;
  logout: () => Promise<void>;
  hasRole: (role: UserRole | UserRole[]) => boolean;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,

  setUser: (user: User) => set({ user, isAuthenticated: true }),

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await authApi.login(email, password);
      if (res.success && res.data) {
        setTokens(res.data.accessToken, res.data.refreshToken);
        set({ user: res.data.user, isAuthenticated: true, isLoading: false });
        return true;
      }
      set({ error: res.message || 'Login failed', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message || 'Login failed', isLoading: false });
      return false;
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const res = await authApi.register(data);
      if (res.success && res.data) {
        setTokens(res.data.accessToken, res.data.refreshToken);
        set({ user: res.data.user, isAuthenticated: true, isLoading: false });
        return true;
      }
      set({ error: res.message || 'Registration failed', isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message || 'Registration failed', isLoading: false });
      return false;
    }
  },

  fetchProfile: async () => {
    const token = getToken();
    if (!token) {
      set({ isAuthenticated: false, user: null });
      return;
    }
    set({ isLoading: true });
    try {
      const res = await authApi.profile();
      if (res.success && res.data) {
        set({ user: res.data, isAuthenticated: true, isLoading: false });
      } else {
        set({ isAuthenticated: false, user: null, isLoading: false });
      }
    } catch {
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  logout: async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore errors during logout
    }
    clearTokens();
    set({ user: null, isAuthenticated: false });
  },

  hasRole: (roles: UserRole | UserRole[]) => {
    const { user } = get();
    if (!user) return false;
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes(user.role);
  },

  clearError: () => set({ error: null }),
}));
