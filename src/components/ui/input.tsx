import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-xl border border-border dark:border-white/15 bg-surface-2/40 dark:bg-surface-2/80 hover:bg-surface-2/60 dark:hover:border-white/30 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground dark:placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-lime/40 focus-visible:border-palette-lime/70 disabled:cursor-not-allowed disabled:opacity-50 transition-all font-mono text-xs sm:text-sm",
            error && "border-destructive focus-visible:ring-destructive",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

