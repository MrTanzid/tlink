"use client";

import { useEffect, useRef } from "react";

export function ReadingProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const isTicking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!isTicking.current) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progress / 100})`;
            barRef.current.style.opacity = progress > 0.5 ? "1" : "0";
          }
          isTicking.current = false;
        });
        isTicking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none print:hidden"
    >
      <div
        ref={barRef}
        className="h-full bg-palette-lime glow-lime-sm transition-opacity duration-150 will-change-transform"
        style={{
          transform: "scaleX(0)",
          transformOrigin: "left",
          opacity: 0,
        }}
      />
    </div>
  );
}
