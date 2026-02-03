import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "secondary" | "ghost" | "outline" | "gradient";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-60",
          {
            "bg-pulse-500 text-white hover:bg-pulse-400": variant === "default",
            "bg-slate-800 text-slate-100 hover:bg-slate-700": variant === "secondary",
            "bg-transparent text-slate-100 hover:bg-slate-800/60": variant === "ghost",
            "border border-slate-700 text-slate-100 hover:bg-slate-800/60": variant === "outline",
            "bg-gradient-to-r from-pulse-500 to-saffron-400 text-white shadow-glow":
              variant === "gradient"
          },
          {
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-4": size === "md",
            "h-12 px-6 text-base": size === "lg",
            "h-9 w-9": size === "icon"
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
