"use client";

import type { ReactNode } from "react";
import { type LucideIcon, InboxIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  /** Icon to display. Defaults to InboxIcon. */
  icon?: LucideIcon;
  /** Main heading. */
  title: string;
  /** Supporting description. */
  description?: string;
  /** Primary CTA label. */
  actionLabel?: string;
  /** Primary CTA handler. */
  onAction?: () => void;
  /** Optional secondary slot (e.g. a link). */
  children?: ReactNode;
  /** Additional className for the wrapper. */
  className?: string;
}

/**
 * Empty state component.
 * Shown when a list or data view has no results.
 */
export function EmptyState({
  icon: Icon = InboxIcon,
  title,
  description,
  actionLabel,
  onAction,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className,
      )}
    >
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
        <Icon className="size-8 text-muted-foreground" strokeWidth={1.5} />
      </div>

      <h3 className="text-base font-semibold text-foreground">{title}</h3>

      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-6" size="sm">
          {actionLabel}
        </Button>
      )}

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
