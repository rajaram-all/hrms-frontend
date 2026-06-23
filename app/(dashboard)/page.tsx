import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Dashboard home page.
 * Content will be built in Phase 4.
 */
export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's what's happening."
      />
      {/* Dashboard content — Phase 4 */}
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Dashboard content coming in Phase 4
      </div>
    </PageContainer>
  );
}
