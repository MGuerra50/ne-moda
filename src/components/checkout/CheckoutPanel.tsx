"use client";

import { useState } from "react";
import { useScrollState } from "@/context/ScrollContext";
import { SizeSelector } from "@/components/checkout/SizeSelector";
import { MagneticButton } from "@/components/checkout/MagneticButton";
import { cn } from "@/lib/cn";

export function CheckoutPanel() {
  const { progress, activeSection } = useScrollState();
  const [selectedSize, setSelectedSize] = useState("M");
  const isVisible = progress >= 0.82 || activeSection === "climax";

  return (
    <aside
      className={cn(
        "pointer-events-auto fixed right-0 top-0 z-40 flex h-full w-full max-w-md flex-col justify-center border-l border-white/10 bg-black/70 px-8 py-24 backdrop-blur-2xl transition-transform duration-700 ease-out md:px-12",
        isVisible ? "translate-x-0" : "translate-x-full"
      )}
      aria-hidden={!isVisible}
    >
      <p className="text-xs tracking-[0.3em] text-accent-orange">
        EDIÇÃO FUNDADOR
      </p>
      <h2 className="mt-4 text-3xl font-light tracking-tight text-white">
        Conjunto NX-01
      </h2>
      <p className="mt-2 text-sm text-text-muted">
        Jaqueta + Calça Cargo — Lote de 50 unidades
      </p>
      <p className="mt-6 text-2xl font-light tracking-wide text-white">
        R$ 12.800
      </p>
      <p className="mt-1 text-xs text-white/40">
        ou 12× de R$ 1.066 sem juros
      </p>

      <div className="mt-10">
        <SizeSelector selected={selectedSize} onSelect={setSelectedSize} />
      </div>

      <div className="mt-8 space-y-3">
        <MagneticButton onClick={() => {}}>
          ADICIONAR À SACOLA
        </MagneticButton>
        <MagneticButton variant="secondary" onClick={() => {}}>
          RESERVAR EDIÇÃO LIMITADA
        </MagneticButton>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-white/30">
        Envio expresso incluso. Garantia vitalícia de reparo em componentes
        eletrônicos integrados.
      </p>
    </aside>
  );
}
