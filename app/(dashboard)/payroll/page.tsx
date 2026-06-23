import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Payroll" };

export default function PayrollPage() {
  return (
    <PageContainer>
      <PageHeader title="Payroll" description="Manage payroll and salary slips." />
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Payroll module coming in Phase 8
      </div>
    </PageContainer>
  );
}
