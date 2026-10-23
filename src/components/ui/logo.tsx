import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: "sm" | "md" | "lg";
  subtitle?: string | false;
}

export function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div
      className={`relative rounded-xl bg-foreground text-background dark:bg-white dark:text-zinc-950 flex items-center justify-center shadow-xs shrink-0 overflow-hidden ${className}`}
      style={{
        width: 32,
        height: 32,
        minWidth: 32,
        minHeight: 32,
        maxWidth: 32,
        maxHeight: 32,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        style={{
          width: 22,
          height: 22,
          maxWidth: 22,
          maxHeight: 22,
          display: "block",
        }}
      >
        {/* Top T-bar with rounded pill aesthetic */}
        <path
          d="M6 7.5C6 6.67157 6.67157 6 7.5 6H24.5C25.3284 6 26 6.67157 26 7.5V10C26 10.5523 25.5523 11 25 11H7C6.44772 11 6 10.5523 6 10V7.5Z"
          fill="currentColor"
        />
        {/* Vertical stem connected into dynamic link-loop terminal */}
        <path
          d="M13.5 12C13.5 11.4477 13.9477 11 14.5 11H17.5C18.0523 11 18.5 11.4477 18.5 12V21C18.5 22.6569 17.1569 24 15.5 24H15C13.8954 24 13 23.1046 13 22V12Z"
          fill="currentColor"
        />
        {/* Link Node Dot with luminous accent */}
        <circle cx="22" cy="18" r="2.5" fill="#a7f432" />
        <path
          d="M20 18C20 16.8954 20.8954 16 22 16C23.1046 16 24 16.8954 24 18C24 19.1046 23.1046 20 22 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export function Logo({
  className = "",
  iconOnly = false,
  size = "md",
  subtitle = "LINK INTELLIGENCE",
}: LogoProps) {
  const sizeClasses = {
    sm: { icon: "w-7 h-7", text: "text-base", sub: "text-[8px] tracking-[0.18em]" },
    md: { icon: "w-8 h-8", text: "text-lg", sub: "text-[9px] tracking-[0.2em]" },
    lg: { icon: "w-10 h-10", text: "text-xl", sub: "text-[10px] tracking-[0.22em]" },
  }[size];

  return (
    <Link
      href="/"
      aria-label="TLink Home"
      className={`group inline-flex items-center gap-2.5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl ${className}`}
      style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
    >
      <LogoMark
        className={`${sizeClasses.icon} group-hover:scale-105 transition-transform duration-200`}
      />
      {!iconOnly && (
        <div className="flex flex-col justify-center leading-none">
          <span
            className={`font-black tracking-tight text-foreground font-mono ${sizeClasses.text} leading-none`}
          >
            TLink
          </span>
          {subtitle && (
            <span
              className={`font-bold uppercase text-muted-foreground/75 font-mono ${sizeClasses.sub} mt-1 leading-none`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
