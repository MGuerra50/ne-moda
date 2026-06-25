"use client";

import { cn } from "@/lib/cn";
import { useMagneticButton } from "@/hooks/useMagneticButton";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export function MagneticButton({
  children,
  onClick,
  variant = "primary",
  className,
}: MagneticButtonProps) {
  const { ref, handleMouseMove, handleMouseLeave } =
    useMagneticButton<HTMLButtonElement>();

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "focus-ring relative w-full px-8 py-4 text-xs tracking-[0.25em] transition-shadow duration-300",
        variant === "primary" &&
          "border border-white bg-transparent text-white hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
        variant === "secondary" &&
          "border border-white/20 text-white/60 hover:border-white/40 hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
}
