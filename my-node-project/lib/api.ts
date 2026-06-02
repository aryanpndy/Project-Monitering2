// ─── API Client ────────────────────────────────────────────────
// Centralized HTTP client that communicates with the Express backend.
// All requests are prefixed with /api and automatically attach the
// JWT access token from localStorage when available.
// ────────────────────────────────────────────────────────────────

const API_BASE = '/api';

// ─── Token helpers ─────────────────────────────────────────────
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
};

export const setTokens = (access: string, refresh: string) => {
  localStorage.setItem('accessToken', access);
  localStorage.setItem('refreshToken', refresh);
};

export const clearTokens = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
};

export const getRefreshToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('refreshToken');
};

// ─── Generic fetch wrapper ─────────────────────────────────────
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function request<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getToken();

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Don't set Content-Type for FormData (browser sets it with boundary)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  // Handle 401 – try token refresh once
  if (response.status === 401) {
    const refreshed = await attemptTokenRefresh();
    if (refreshed) {
      // Retry original request with new token
      headers['Authorization'] = `Bearer ${getToken()}`;
      const retryResponse = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
      });
      if (!retryResponse.ok) {
        const errorData = await retryResponse.json().catch(() => ({}));
        throw new ApiError(
          errorData.message || 'Request failed after token refresh',
          retryResponse.status,
          errorData
        );
      }
      return retryResponse.json();
    } else {
      // Refresh failed – force logout
      clearTokens();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw new ApiError('Session expired', 401);
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `HTTP ${response.status}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

async function attemptTokenRefresh(): Promise<boolean> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (data.success && data.data?.accessToken) {
      setTokens(data.data.accessToken, data.data.refreshToken || refreshToken);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// ─── Auth API ──────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (data: { name: string; email: string; password: string; role?: string }) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  profile: () => request('/auth/profile'),

  logout: () =>
    request('/auth/logout', { method: 'POST' }),

  refresh: (refreshToken: string) =>
    request('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    }),
};

// ─── Inspections API ───────────────────────────────────────────
export const inspectionsApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return request(`/inspections${query}`);
  },

  getById: (id: string) => request(`/inspections/${id}`),

  getStats: () => request('/inspections/stats'),

  create: (data: any) =>
    request('/inspections', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    request(`/inspections/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  review: (id: string, data: { status: string; remarks?: string }) =>
    request(`/inspections/${id}/review`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request(`/inspections/${id}`, { method: 'DELETE' }),
};

// ─── Employees API ─────────────────────────────────────────────
export const employeesApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return request(`/employees${query}`);
  },

  getById: (id: string) => request(`/employees/${id}`),

  create: (data: any) =>
    request('/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    request(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request(`/employees/${id}`, { method: 'DELETE' }),
};

// ─── Assignments API ───────────────────────────────────────────
export const assignmentsApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return request(`/assignments${query}`);
  },

  create: (data: any) =>
    request('/assignments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  review: (id: string, data: { status: string; rejectionReason?: string }) =>
    request(`/assignments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ─── Reports API ───────────────────────────────────────────────
export const reportsApi = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return request(`/reports${query}`);
  },

  getById: (id: string) => request(`/reports/${id}`),

  create: (formData: FormData) =>
    request('/reports', {
      method: 'POST',
      body: formData,
    }),

  update: (id: string, formData: FormData) =>
    request(`/reports/${id}`, {
      method: 'PUT',
      body: formData,
    }),
};

// ─── Notifications API ────────────────────────────────────────
export const notificationsApi = {
  getAll: () => request('/notifications'),

  markAsRead: (id: string) =>
    request(`/notifications/${id}/read`, { method: 'PUT' }),
};

export { ApiError };
export default request;
