import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Recruitment" };

export default function RecruitmentPage() {
  return (
    <PageContainer>
      <PageHeader title="Recruitment" description="Manage job postings and applicants." />
      <div className="mt-8 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-24 text-muted-foreground text-sm">
        Recruitment module coming in Phase 9
      </div>
    </PageContainer>
  );
}
