import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Attendance" };

export default function AttendancePage() {
  return (
    <PageContainer>
      <PageHeader title="Attendance" description="Track daily attendance." />
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Attendance module coming in Phase 6
      </div>
    </PageContainer>
  );
}
