"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutGrid,
  Users,
  CalendarDays,
  Box,
  CreditCard,
  Plug,
  Settings,
  Search,
  ChevronDown
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const ranges = ["Today", "7D", "30D"];

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/inventory", label: "Inventory", icon: Box },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/integrations", label: "Integrations", icon: Plug },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Topbar() {
  const pathname = usePathname();
  const active = navItems.find((item) => item.href === pathname) ?? navItems[0];
  const ActiveIcon = active.icon;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/80 bg-slate-950/60 px-6 py-4">
      <div className="flex items-center gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Business Pulse</p>
          <p className="text-base font-semibold">Tuesday, Feb 3, 2026</p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary" className="gap-2 rounded-xl">
              <ActiveIcon className="h-4 w-4" />
              <span>{active.label}</span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-60 p-2">
            <div className="space-y-1">
              {navItems.map((item) => {
                const ItemIcon = item.icon;
                const isActive = item.href === active.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 transition",
                      isActive ? "bg-slate-800" : "hover:bg-slate-800/70"
                    )}
                  >
                    <ItemIcon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input className="pl-9" placeholder="Search customers, appointments, payments" />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
          {ranges.map((range) => (
            <Button key={range} variant={range === "Today" ? "secondary" : "ghost"} size="sm">
              {range}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
