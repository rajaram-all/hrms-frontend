"use client";

import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  /** Full name — used for initials fallback. */
  name: string;
  /** Avatar image URL. */
  src?: string;
  /** Size variant. */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Additional className. */
  className?: string;
}

const sizeClasses = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-9 text-sm",
  lg: "size-11 text-base",
  xl: "size-14 text-lg",
} as const;

/**
 * Extract initials from a full name.
 * "John Doe" → "JD", "Alice" → "A"
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? "?";
  return (
    (parts[0][0]?.toUpperCase() ?? "") +
    (parts[parts.length - 1][0]?.toUpperCase() ?? "")
  );
}

/**
 * Generate a deterministic background color from a name string.
 * Ensures the same person always gets the same color.
 */
function getAvatarColor(name: string): string {
  const colors = [
    "bg-violet-500",
    "bg-indigo-500",
    "bg-blue-500",
    "bg-sky-500",
    "bg-cyan-500",
    "bg-teal-500",
    "bg-emerald-500",
    "bg-rose-500",
    "bg-orange-500",
    "bg-amber-500",
  ];
  const index =
    name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  return colors[index] ?? "bg-primary";
}

/**
 * User avatar with image support and initials fallback.
 * Color is deterministically generated from the user's name.
 */
export function UserAvatar({ name, src, size = "md", className }: UserAvatarProps) {
  const initials = getInitials(name);
  const bgColor = getAvatarColor(name);

  return (
    <Avatar className={cn(sizeClasses[size], className)}>
      {src && <AvatarImage src={src} alt={name} />}
      <AvatarFallback
        className={cn("font-semibold text-white", bgColor)}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

/**
 * Avatar with name and optional subtitle displayed next to it.
 */
interface UserAvatarWithNameProps extends UserAvatarProps {
  subtitle?: string;
  children?: ReactNode;
}

export function UserAvatarWithName({
  name,
  src,
  size = "sm",
  subtitle,
  children,
  className,
}: UserAvatarWithNameProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <UserAvatar name={name} src={src} size={size} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  );
}
