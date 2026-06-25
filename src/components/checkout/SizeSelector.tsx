"use client";

import { cn } from "@/lib/cn";

const SIZES = ["P", "M", "G", "GG"] as const;

interface SizeSelectorProps {
  selected: string;
  onSelect: (size: string) => void;
}

export function SizeSelector({ selected, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <p className="mb-3 text-xs tracking-[0.2em] text-white/40">TAMANHO</p>
      <div className="flex gap-2">
        {SIZES.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onSelect(size)}
            className={cn(
              "focus-ring h-11 w-11 border text-xs tracking-widest transition-all duration-300",
              selected === size
                ? "border-white bg-white text-black"
                : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
            )}
            aria-pressed={selected === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
