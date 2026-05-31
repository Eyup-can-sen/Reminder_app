import { create } from "zustand";
import { User } from "@/lib/api/auth";
import Cookie from "js-cookie";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  logout: () => void;
  hydrateFromStorage: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user }),

  setIsAuthenticated: (value) => set({ isAuthenticated: value }),

  setIsLoading: (value) => set({ isLoading: value }),

  logout: () => {
    Cookie.remove("accessToken");
    Cookie.remove("refreshToken");
    set({ user: null, isAuthenticated: false });
  },

  hydrateFromStorage: () => {
    const accessToken = Cookie.get("accessToken");
    const refreshToken = Cookie.get("refreshToken");
    set({
      isAuthenticated: !!(accessToken && refreshToken),
      isLoading: false,
    });
  },
}));
