import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UIState {
  /** Whether the sidebar is collapsed (icon-only mode). */
  sidebarCollapsed: boolean;
  /** Whether the mobile drawer is open. */
  mobileDrawerOpen: boolean;
  /** Current color theme. */
  theme: "light" | "dark" | "system";
}

interface UIActions {
  /** Toggle sidebar collapsed state. */
  toggleSidebar: () => void;
  /** Explicitly set sidebar collapsed state. */
  setSidebarCollapsed: (collapsed: boolean) => void;
  /** Toggle mobile drawer. */
  toggleMobileDrawer: () => void;
  /** Open mobile drawer. */
  openMobileDrawer: () => void;
  /** Close mobile drawer. */
  closeMobileDrawer: () => void;
  /** Set theme. */
  setTheme: (theme: UIState["theme"]) => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      /* ─── State ─── */
      sidebarCollapsed: false,
      mobileDrawerOpen: false,
      theme: "system",

      /* ─── Actions ─── */
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarCollapsed: (collapsed) =>
        set({ sidebarCollapsed: collapsed }),

      toggleMobileDrawer: () =>
        set((state) => ({ mobileDrawerOpen: !state.mobileDrawerOpen })),

      openMobileDrawer: () => set({ mobileDrawerOpen: true }),

      closeMobileDrawer: () => set({ mobileDrawerOpen: false }),

      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "hrms-ui",
      storage: createJSONStorage(() => localStorage),
      // Only persist sidebar and theme preferences
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    },
  ),
);
