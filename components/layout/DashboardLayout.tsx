"use client";

import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileDrawer } from "./MobileDrawer";

interface DashboardLayoutProps {
  children: ReactNode;
}

/**
 * Dashboard shell layout.
 * Combines Sidebar (desktop) + MobileDrawer + Topbar + main content area.
 * Used by app/(dashboard)/layout.tsx.
 */
export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile drawer */}
      <MobileDrawer />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <Topbar />

        {/* Page content */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto"
          aria-label="Main content"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
