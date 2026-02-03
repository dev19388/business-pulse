import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "success" | "warning" | "danger" | "info";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        {
          "border-slate-700 bg-slate-800 text-slate-200": variant === "default",
          "border-slate-600 text-slate-200": variant === "outline",
          "border-emerald-500/40 bg-emerald-500/10 text-emerald-200": variant === "success",
          "border-amber-400/40 bg-amber-400/10 text-amber-200": variant === "warning",
          "border-rose-400/40 bg-rose-400/10 text-rose-200": variant === "danger",
          "border-sky-400/40 bg-sky-400/10 text-sky-200": variant === "info"
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
