"use client";

import { cn } from "@/lib/utils";

type StatusVariant =
  | "active"
  | "inactive"
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled"
  | "draft"
  | "published"
  | "present"
  | "absent"
  | "late"
  | "on_leave";

interface StatusBadgeProps {
  /** The status value. */
  status: StatusVariant;
  /** Optional custom label override. */
  label?: string;
  /** Whether to show a dot indicator. */
  showDot?: boolean;
  /** Additional className. */
  className?: string;
}

const statusConfig: Record<
  StatusVariant,
  { label: string; className: string; dotClassName: string }
> = {
  active: {
    label: "Active",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  inactive: {
    label: "Inactive",
    className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    dotClassName: "bg-slate-400",
  },
  pending: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    dotClassName: "bg-amber-500",
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    dotClassName: "bg-red-500",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    dotClassName: "bg-slate-400",
  },
  draft: {
    label: "Draft",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    dotClassName: "bg-blue-400",
  },
  published: {
    label: "Published",
    className: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
    dotClassName: "bg-violet-500",
  },
  present: {
    label: "Present",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  absent: {
    label: "Absent",
    className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    dotClassName: "bg-red-500",
  },
  late: {
    label: "Late",
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    dotClassName: "bg-orange-500",
  },
  on_leave: {
    label: "On Leave",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400",
    dotClassName: "bg-sky-500",
  },
};

/**
 * Color-coded status badge used across all HRMS modules.
 * Covers employee status, leave approval, attendance, payroll, and recruitment statuses.
 */
export function StatusBadge({
  status,
  label,
  showDot = true,
  className,
}: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className,
      )}
    >
      {showDot && (
        <span
          className={cn("size-1.5 rounded-full", config.dotClassName)}
          aria-hidden="true"
        />
      )}
      {label ?? config.label}
    </span>
  );
}
