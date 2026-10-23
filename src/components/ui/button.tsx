import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-[transform,opacity,background-color,border-color,box-shadow] duration-100 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none select-none rounded-xl active:scale-[0.97] touch-manipulation cursor-pointer";

    const variants = {
      primary:
        "bg-primary text-primary-foreground font-semibold hover:brightness-105 active:scale-[0.96] shadow-subtle dark:shadow-[0_0_16px_rgba(167,244,50,0.22)]",
      secondary:
        "bg-surface-2 text-foreground hover:bg-surface-3 border border-border/80 dark:border-white/15 active:bg-surface-3",
      outline:
        "border border-border/80 dark:border-white/20 bg-card hover:bg-surface-2 hover:border-zinc-400 dark:hover:border-white/40 text-foreground shadow-subtle active:bg-surface-2",
      ghost: "hover:bg-surface-2 text-foreground active:bg-surface-3",
      destructive:
        "bg-destructive text-destructive-foreground hover:opacity-90 shadow-subtle active:opacity-100",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-9 px-4 text-xs gap-2",
      lg: "h-11 px-6 text-sm gap-2.5",
      icon: "h-9 w-9 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin text-current shrink-0" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
