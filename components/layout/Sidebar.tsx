"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon, Building2Icon } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAVIGATION } from "@/constants/navigation";
import { useUIStore } from "@/store/ui.store";
import { APP_NAME } from "@/constants/app";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

/**
 * Desktop sidebar — collapsible, with icon-only mode.
 * Driven by the NAVIGATION config in constants/navigation.ts.
 */
export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <TooltipProvider delay={0}>
      <aside
        className={cn(
          "relative hidden lg:flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 ease-in-out",
          sidebarCollapsed ? "w-16" : "w-64",
        )}
      >
        {/* ── Logo ── */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-sidebar-border px-4",
            sidebarCollapsed ? "justify-center px-0" : "gap-3",
          )}
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Building2Icon className="size-4 text-primary-foreground" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-base font-bold tracking-tight text-sidebar-foreground">
              {APP_NAME}
            </span>
          )}
        </div>

        {/* ── Navigation ── */}
        <ScrollArea className="flex-1 py-4">
          <nav className="flex flex-col gap-6 px-3">
            {NAVIGATION.map((group) => (
              <div key={group.title ?? "main"}>
                {/* Group title */}
                {group.title && !sidebarCollapsed && (
                  <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {group.title}
                  </p>
                )}
                {sidebarCollapsed && group.title && (
                  <Separator className="mb-3 bg-sidebar-border" />
                )}

                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(item.href));

                    const linkContent = (
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                          sidebarCollapsed && "justify-center px-0",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        {/* Active indicator bar */}
                        {isActive && !sidebarCollapsed && (
                          <span className="absolute left-0 h-8 w-0.5 rounded-r-full bg-primary" />
                        )}
                        <item.icon
                          className={cn(
                            "shrink-0",
                            sidebarCollapsed ? "size-5" : "size-4",
                            isActive
                              ? "text-sidebar-primary"
                              : "text-muted-foreground",
                          )}
                        />
                        {!sidebarCollapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                        {!sidebarCollapsed && item.badge && (
                          <span className="ml-auto rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );

                    return (
                      <li key={item.href} className="relative">
                        {sidebarCollapsed ? (
                          <Tooltip>
                            <TooltipTrigger
                              render={linkContent}
                            />
                            <TooltipContent side="right">
                              {item.label}
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          linkContent
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </ScrollArea>

        {/* ── Collapse Toggle ── */}
        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={toggleSidebar}
            className="flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <ChevronRightIcon className="size-4" />
            ) : (
              <>
                <ChevronLeftIcon className="size-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
