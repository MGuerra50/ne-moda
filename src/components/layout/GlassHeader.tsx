"use client";

import { Logo } from "@/components/layout/Logo";

const navItems = ["Coleção", "Sobre", "Sacola"];

export function GlassHeader() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[rgba(0,0,0,0.5)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#"
          className="transition-opacity hover:opacity-80"
          aria-label="NEXUS — início"
        >
          <Logo size="sm" priority />
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs tracking-[0.2em] text-white/60 transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="focus-ring text-xs tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          aria-label="Abrir sacola"
        >
          SACOLA (0)
        </button>
      </div>
    </header>
  );
}
