"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { XIcon, Building2Icon } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { NAVIGATION } from "@/constants/navigation";
import { useUIStore } from "@/store/ui.store";
import { APP_NAME } from "@/constants/app";

/**
 * Mobile navigation drawer.
 * Uses a Sheet (slide-over panel) for mobile navigation.
 * Closes automatically on route change.
 */
export function MobileDrawer() {
  const pathname = usePathname();
  const { mobileDrawerOpen, closeMobileDrawer } = useUIStore();

  return (
    <Sheet open={mobileDrawerOpen} onOpenChange={closeMobileDrawer}>
      <SheetContent side="left" className="p-0 w-72 bg-sidebar">
        {/* Screen reader title */}
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={closeMobileDrawer}
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Building2Icon className="size-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold tracking-tight text-sidebar-foreground">
              {APP_NAME}
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={closeMobileDrawer}
            className="size-8 text-muted-foreground"
            aria-label="Close navigation"
          >
            <XIcon className="size-4" />
          </Button>
        </div>

        {/* Navigation */}
        <ScrollArea className="h-[calc(100vh-4rem)] py-4">
          <nav className="flex flex-col gap-5 px-3">
            {NAVIGATION.map((group) => (
              <div key={group.title ?? "main"}>
                {group.title && (
                  <>
                    <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                      {group.title}
                    </p>
                    <Separator className="mb-2 bg-sidebar-border" />
                  </>
                )}

                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(item.href));

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeMobileDrawer}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                            isActive
                              ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                              : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                          )}
                        >
                          <item.icon
                            className={cn(
                              "size-4 shrink-0",
                              isActive
                                ? "text-sidebar-primary"
                                : "text-muted-foreground",
                            )}
                          />
                          {item.label}
                          {item.badge && (
                            <span className="ml-auto rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
