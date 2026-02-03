"use client";

import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Search,
  CalendarDays,
  Users,
  Box,
  CreditCard,
  Bell,
  Wifi,
  BatteryFull
} from "lucide-react";

export function Taskbar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/70 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" className="h-9 w-9 rounded-2xl bg-white/10">
            <Sparkles className="h-4 w-4 text-pulse-300" />
          </Button>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2 py-1">
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Search className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <CalendarDays className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Users className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Box className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <CreditCard className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-1">
            <Bell className="h-4 w-4 text-slate-400" />
            <span>2 alerts</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4 text-slate-400" />
            <BatteryFull className="h-4 w-4 text-slate-400" />
            <span className="text-slate-400">Tue, Feb 3 · 11:28 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
