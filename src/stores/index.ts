"use client";

import { create } from "zustand";
import type { UserWithProfile } from "@/types";

interface AuthState {
  user: UserWithProfile | null;
  isLoading: boolean;
  setUser: (user: UserWithProfile | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ user: null, isLoading: false }),
}));

interface UIState {
  sidebarOpen: boolean;
  mobileNavOpen: boolean;
  theme: "light" | "dark" | "system";
  searchOpen: boolean;
  commandOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileNav: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  toggleSearch: () => void;
  toggleCommand: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  mobileNavOpen: false,
  theme: "system",
  searchOpen: false,
  commandOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
  setTheme: (theme) => set({ theme }),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  toggleCommand: () => set((s) => ({ commandOpen: !s.commandOpen })),
}));

interface NotificationState {
  unreadCount: number;
  setUnreadCount: (count: number) => void;
  incrementUnread: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  unreadCount: 0,
  setUnreadCount: (count) => set({ unreadCount: count }),
  incrementUnread: () => set((s) => ({ unreadCount: s.unreadCount + 1 })),
}));

interface MessageState {
  unreadCount: number;
  activeConversation: string | null;
  setUnreadCount: (count: number) => void;
  setActiveConversation: (id: string | null) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
  unreadCount: 0,
  activeConversation: null,
  setUnreadCount: (count) => set({ unreadCount: count }),
  setActiveConversation: (id) => set({ activeConversation: id }),
}));
