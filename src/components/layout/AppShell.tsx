"use client";

import { ReactNode } from "react";
import { Topbar } from "@/components/layout/Topbar";
import { Taskbar } from "@/components/layout/Taskbar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-surface min-h-screen text-slate-100">
      <div className="min-h-screen pb-16">
        <Topbar />
        <main className="px-6 py-6">{children}</main>
      </div>
      <Taskbar />
    </div>
  );
}
