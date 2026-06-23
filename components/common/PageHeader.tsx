"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  /** Page title. */
  title: string;
  /** Optional subtitle / description. */
  description?: string;
  /** Slot for action buttons (right side). */
  actions?: ReactNode;
  /** Additional className for the wrapper. */
  className?: string;
}

/**
 * Standard page header with title, optional description, and right-side actions.
 * Used at the top of every dashboard page.
 *
 * @example
 * <PageHeader
 *   title="Employees"
 *   description="Manage all employee records"
 *   actions={<Button>Add Employee</Button>}
 * />
 */
export function PageHeader({
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2 mt-3 sm:mt-0">
          {actions}
        </div>
      )}
    </div>
  );
}
