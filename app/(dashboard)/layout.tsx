import type { ReactNode } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

interface DashboardGroupLayoutProps {
  children: ReactNode;
}

/**
 * Route group layout for all (dashboard) pages.
 * Wraps all dashboard pages in the DashboardLayout shell
 * (Sidebar + Topbar + MobileDrawer).
 *
 * Route protection is handled by middleware.ts.
 */
export default function DashboardGroupLayout({
  children,
}: DashboardGroupLayoutProps) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
