"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutGrid,
  Users,
  CalendarDays,
  Box,
  CreditCard,
  Settings,
  Plug,
  PanelLeftOpen,
  PanelLeftClose
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/inventory", label: "Inventory", icon: Box },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/integrations", label: "Integrations", icon: Plug },
  { href: "/settings", label: "Settings", icon: Settings }
];

const storageKey = "jio-pulse-sidebar";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) setCollapsed(stored === "collapsed");
  }, []);

  useEffect(() => {
    localStorage.setItem(storageKey, collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  return (
    <aside
      className={cn(
        "flex h-full flex-col gap-6 border-r border-slate-900/80 bg-slate-950/60 p-4 transition-all duration-200",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex items-center justify-end">
        <Button
          size="icon"
          variant="ghost"
          className="h-9 w-9"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition",
                active ? "bg-slate-800 text-white" : "hover:bg-slate-900/70",
                collapsed && "justify-center"
              )}
            >
              <Icon className="h-4 w-4" />
              {!collapsed ? item.label : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
