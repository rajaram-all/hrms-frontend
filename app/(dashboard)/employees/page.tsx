import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Employees" };

export default function EmployeesPage() {
  return (
    <PageContainer>
      <PageHeader title="Employees" description="Manage employee records." />
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Employee list coming in Phase 5
      </div>
    </PageContainer>
  );
}
