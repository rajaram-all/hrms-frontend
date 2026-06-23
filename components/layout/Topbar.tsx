"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BellIcon,
  MenuIcon,
  SunIcon,
  MoonIcon,
  MonitorIcon,
  LogOutIcon,
  UserIcon,
  SettingsIcon,
  ChevronDownIcon,
  Building2Icon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { UserAvatar } from "@/components/common/UserAvatar";
import { useAuthStore } from "@/store/auth.store";
import { useUIStore } from "@/store/ui.store";
import { ROUTES } from "@/constants/routes";
import { APP_NAME } from "@/constants/app";

/**
 * Derive a readable breadcrumb label from a pathname segment.
 */
function segmentToLabel(segment: string): string {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Build breadcrumb items from the current pathname.
 */
function useBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return segments.map((segment, index) => ({
    label: segmentToLabel(segment),
    href: "/" + segments.slice(0, index + 1).join("/"),
    isLast: index === segments.length - 1,
  }));
}

/**
 * Theme toggle dropdown menu item group.
 */
function ThemeMenu() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
        Theme
      </DropdownMenuLabel>
      <DropdownMenuItem onClick={() => setTheme("light")}>
        <SunIcon className="mr-2 size-4" />
        Light
        {theme === "light" && (
          <span className="ml-auto text-xs text-primary">✓</span>
        )}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => setTheme("dark")}>
        <MoonIcon className="mr-2 size-4" />
        Dark
        {theme === "dark" && (
          <span className="ml-auto text-xs text-primary">✓</span>
        )}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => setTheme("system")}>
        <MonitorIcon className="mr-2 size-4" />
        System
        {theme === "system" && (
          <span className="ml-auto text-xs text-primary">✓</span>
        )}
      </DropdownMenuItem>
    </DropdownMenuGroup>
  );
}

/**
 * Top navigation bar for the dashboard layout.
 * Contains: mobile menu toggle, breadcrumbs, notifications, user menu.
 */
export function Topbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { openMobileDrawer } = useUIStore();
  const breadcrumbs = useBreadcrumbs();
  const router = useRouter();

  const displayName = user
    ? `${user.firstName} ${user.lastName}`
    : "User";

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 lg:px-6">
      {/* Mobile menu toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={openMobileDrawer}
        aria-label="Open navigation menu"
      >
        <MenuIcon className="size-5" />
      </Button>

      {/* Mobile logo */}
      <Link
        href={ROUTES.DASHBOARD}
        className="flex items-center gap-2 lg:hidden"
      >
        <div className="flex size-7 items-center justify-center rounded-md bg-primary">
          <Building2Icon className="size-4 text-primary-foreground" />
        </div>
        <span className="text-sm font-bold">{APP_NAME}</span>
      </Link>

      {/* Breadcrumbs — desktop only */}
      <nav
        aria-label="Breadcrumb"
        className="hidden lg:flex items-center gap-1 text-sm"
      >
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.href} className="flex items-center gap-1">
            {i > 0 && (
              <span className="text-muted-foreground/50 select-none">/</span>
            )}
            {crumb.isLast ? (
              <span className="font-medium text-foreground">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        aria-label="Notifications"
      >
        <BellIcon className="size-5" />
        {/* Unread indicator */}
        <span className="absolute right-2 top-2 size-2 rounded-full bg-primary" />
      </Button>

      <Separator orientation="vertical" className="h-6" />

      {/* User Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-2 h-9"
              aria-label="User menu"
            >
              <UserAvatar name={displayName} src={user?.avatar} size="sm" />
              <div className="hidden sm:flex flex-col items-start">
                <span className="text-sm font-medium leading-none">
                  {displayName}
                </span>
                <span className="text-xs text-muted-foreground leading-none mt-0.5 capitalize">
                  {user?.role?.replace(/_/g, " ") ?? "HR Admin"}
                </span>
              </div>
              <ChevronDownIcon className="size-3.5 text-muted-foreground hidden sm:block" />
            </Button>
          }
        />

        <DropdownMenuContent align="end" className="w-60">
          {/* User info header */}
          <DropdownMenuLabel className="pb-2">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold">{displayName}</p>
              <p className="text-xs text-muted-foreground font-normal truncate">
                {user?.email ?? ""}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          {/* Navigation actions */}
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => router.push(ROUTES.PROFILE)}>
              <UserIcon className="mr-2 size-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(ROUTES.SETTINGS.OVERVIEW)}>
              <SettingsIcon className="mr-2 size-4" />
              Settings
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />

          {/* Theme */}
          <ThemeMenu />
          <DropdownMenuSeparator />

          {/* Logout */}
          <DropdownMenuItem
            onClick={logout}
            className="text-destructive focus:text-destructive focus:bg-destructive/10"
          >
            <LogOutIcon className="mr-2 size-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
