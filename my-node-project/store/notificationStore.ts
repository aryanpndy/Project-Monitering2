import { create } from 'zustand';
import { Notification } from '@/types';
import { notificationsApi } from '@/lib/api';

interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  // API-connected actions
  fetchNotifications: () => Promise<void>;
  markAsReadApi: (id: string) => Promise<void>;
  // Local state actions
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAllNotifications: () => void;
  setNotifications: (notifications: Notification[]) => void;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  // ─── API Actions ───────────────────────────────────────────────
  fetchNotifications: async () => {
    set({ isLoading: true });
    try {
      const res = await notificationsApi.getAll();
      if (res.success && res.data) {
        const notifications = res.data;
        set({
          notifications,
          unreadCount: notifications.filter((n: Notification) => !n.read).length,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  markAsReadApi: async (id: string) => {
    try {
      await notificationsApi.markAsRead(id);
      // Update local state optimistically
      set((state) => {
        const updated = state.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        );
        return {
          notifications: updated,
          unreadCount: updated.filter((n) => !n.read).length,
        };
      });
    } catch {
      // ignore
    }
  },

  // ─── Local Actions ─────────────────────────────────────────────
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
    unreadCount: state.unreadCount + 1,
  })),
  markAsRead: (id) => set((state) => {
    const updated = state.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    const unreadCount = updated.filter((n) => !n.read).length;
    return { notifications: updated, unreadCount };
  }),
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
    unreadCount: 0,
  })),
  deleteNotification: (id) => set((state) => {
    const notification = state.notifications.find((n) => n.id === id);
    return {
      notifications: state.notifications.filter((n) => n.id !== id),
      unreadCount: state.unreadCount - (notification?.read ? 0 : 1),
    };
  }),
  clearAllNotifications: () => set({ notifications: [], unreadCount: 0 }),
  setNotifications: (notifications) => set({
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
  }),
}));
