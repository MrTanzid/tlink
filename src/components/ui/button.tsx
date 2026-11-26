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
      "inline-flex items-center justify-center font-medium transition-[transform,opacity,background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none select-none rounded-xl enabled:active:scale-[0.96] touch-manipulation cursor-pointer";

    const variants = {
      primary:
        "bg-primary text-primary-foreground font-semibold hover:brightness-95 shadow-subtle",
      secondary:
        "bg-surface-2 text-foreground hover:bg-surface-3 border border-border active:bg-surface-3",
      outline:
        "border border-white/15 bg-card hover:bg-surface-2 hover:border-white/30 text-foreground active:bg-surface-2",
      ghost: "hover:bg-surface-2 text-foreground active:bg-surface-3",
      destructive:
        "bg-destructive text-destructive-foreground hover:opacity-90",
    };

    const sizes = {
      sm: "h-10 sm:h-9 px-3.5 sm:px-3 text-xs gap-1.5",
      md: "h-11 sm:h-10 px-4 text-sm sm:text-sm gap-2",
      lg: "h-12 sm:h-11 px-6 text-sm gap-2",
      icon: "h-11 w-11 sm:h-10 sm:w-10 p-0",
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
