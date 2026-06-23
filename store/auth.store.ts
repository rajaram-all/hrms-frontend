import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "@/types/auth.types";
import { clearTokens, setToken, setRefreshToken } from "@/lib/auth";
import type { AuthResponse } from "@/types/auth.types";

interface AuthState {
  /** Authenticated user object. Null when logged out. */
  user: User | null;
  /** Whether the auth state has been hydrated from storage. */
  isHydrated: boolean;
  /** True when a login/logout operation is in progress. */
  isLoading: boolean;
}

interface AuthActions {
  /** Called after a successful login API response. */
  login: (authResponse: AuthResponse) => void;
  /** Clear auth state and tokens. */
  logout: () => void;
  /** Update the current user object (e.g. after profile edit). */
  setUser: (user: User) => void;
  /** Mark the store as hydrated. */
  setHydrated: () => void;
  /** Set loading state. */
  setLoading: (loading: boolean) => void;
  /** Derived: is the user authenticated? */
  isAuthenticated: () => boolean;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      user: null,
      isHydrated: false,
      isLoading: false,

      /* ─── Actions ─── */
      login: (authResponse: AuthResponse) => {
        setToken(authResponse.accessToken);
        setRefreshToken(authResponse.refreshToken);
        set({ user: authResponse.user, isLoading: false });
      },

      logout: () => {
        clearTokens();
        set({ user: null, isLoading: false });
      },

      setUser: (user: User) => {
        set({ user });
      },

      setHydrated: () => {
        set({ isHydrated: true });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      isAuthenticated: () => {
        return Boolean(get().user);
      },
    }),
    {
      name: "hrms-auth",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? sessionStorage : localStorage,
      ),
      // Only persist the user object, not loading states
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
