"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Building2,
  LayoutDashboard,
  FolderKanban,
  Settings,
  Plus,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

const secondaryNav = [{ name: "Help & Support", href: "#", icon: HelpCircle }];

export function AppSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-200",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-3">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5",
            collapsed && "justify-center"
          )}
        >
          {collapsed ? (
            <div className="flex h-8 w-8 items-center justify-center flex-shrink-0">
              <Image
                src="/SilloCore_Logo.png"
                alt="SilloCore Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
          ) : (
            <Image
              src="/SilloCore_Logo.png"
              alt="SilloCore Logo"
              width={120}
              height={32}
              className="object-contain"
            />
          )}
        </Link>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 w-7 p-0 text-sidebar-foreground/50 hover:text-sidebar-foreground",
            collapsed && "hidden"
          )}
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      
      {/* New Project Button */}
      <div className={cn("px-3 py-3", collapsed && "px-2")}>
        <Link href="/project/new">
          <Button className={cn("w-full gap-2", collapsed && "px-0")}>
            <Plus className="h-4 w-4" />
            {!collapsed && "New Project"}
          </Button>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className={cn("flex-1 px-3", collapsed && "px-2")}>
        <p
          className={cn(
            "mb-2 px-3 text-[10px] font-medium uppercase tracking-wider text-sidebar-foreground/40",
            collapsed && "hidden"
          )}
        >
          Menu
        </p>
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/dashboard" && pathname === "/dashboard") ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    collapsed && "justify-center px-2",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                  title={collapsed ? item.name : undefined}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {!collapsed && item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Secondary Nav */}
        <div className={cn("mt-6", collapsed && "mt-4")}>
          <p
            className={cn(
              "mb-2 px-3 text-[10px] font-medium uppercase tracking-wider text-sidebar-foreground/40",
              collapsed && "hidden"
            )}
          >
            Support
          </p>
          <ul className="space-y-1">
            {secondaryNav.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                    collapsed && "justify-center px-2"
                  )}
                  title={collapsed ? item.name : undefined}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {!collapsed && item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* User Section */}
      <div
        className={cn("border-t border-sidebar-border p-3", collapsed && "p-2")}
      >
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg p-2",
            collapsed && "justify-center"
          )}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent flex-shrink-0">
            <span className="text-xs font-medium text-sidebar-accent-foreground">
              JD
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                John Doe
              </p>
              <p className="text-[10px] text-sidebar-foreground/50 truncate">
                john@example.com
              </p>
            </div>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 text-sidebar-foreground/50 hover:text-sidebar-foreground"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Collapse button when collapsed */}
        {collapsed && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full h-7 mt-2 p-0 text-sidebar-foreground/50 hover:text-sidebar-foreground"
            onClick={() => setCollapsed(false)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </aside>
  );
}
