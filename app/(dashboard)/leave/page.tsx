import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Leave" };

export default function LeavePage() {
  return (
    <PageContainer>
      <PageHeader title="Leave" description="Manage leave requests and balances." />
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Leave module coming in Phase 7
      </div>
    </PageContainer>
  );
}
