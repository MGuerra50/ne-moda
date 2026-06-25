"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface HotspotProps {
  x: number;
  y: number;
  label: string;
  description: string;
}

export function Hotspot({ x, y, label, description }: HotspotProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="pointer-events-auto absolute"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        className="focus-ring relative flex h-4 w-4 items-center justify-center rounded-full"
        aria-label={label}
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-orange opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-orange shadow-[0_0_12px_rgba(249,115,22,0.8)]" />
      </button>

      <div
        className={cn(
          "glass-tooltip pointer-events-none absolute left-6 top-1/2 z-50 w-56 -translate-y-1/2 rounded-sm px-4 py-3 transition-all duration-300",
          isHovered ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
        )}
        role="tooltip"
      >
        <p className="text-xs font-medium tracking-wide text-accent-orange">
          {label}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-white/70">
          {description}
        </p>
      </div>
    </div>
  );
}
