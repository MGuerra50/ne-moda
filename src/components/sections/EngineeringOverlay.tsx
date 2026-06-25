"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGSAP } from "@/lib/gsap/registerGSAP";
import { useScrollState } from "@/context/ScrollContext";
import { ENGINEERING_HOTSPOTS } from "@/lib/frames";
import { Hotspot } from "@/components/sections/Hotspot";
import { cn } from "@/lib/cn";

export function EngineeringOverlay() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const { activeSection } = useScrollState();
  const isActive = activeSection === "engineering";

  useGSAP(() => {
    registerGSAP();
    if (!isActive) return;

    const targets = [leftRef.current, rightRef.current].filter(Boolean);
    gsap.fromTo(
      targets,
      { opacity: 0, x: (i) => (i === 0 ? -40 : 40) },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      }
    );
  }, [isActive]);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 transition-opacity duration-700",
        isActive ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        ref={leftRef}
        className="absolute left-6 top-1/3 max-w-xs md:left-12 lg:left-20"
      >
        <p className="text-xs tracking-[0.3em] text-accent-orange">ENGENHARIA &</p>
        <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-4xl">
          Precisão
          <br />
          em Cada Costura
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-text-muted"  style={{ fontWeight: 400 }}>
          Gola estruturada em couro italiano com trilhas de fibra óptica.
          Cada detalhe foi calibrado para resistência e elegância urbana.
        </p>
      </div>

      <div
        ref={rightRef}
        className="absolute left-6 top-[72%] max-w-xs md:left-auto md:right-12 md:top-1/2 lg:right-20"
      >
        <p className="text-[22px] tracking-[0.3em] text-accent-orange md:text-right">
          JAQUETA NX-01
        </p>
        <p className="mt-3 text-[17px] leading-relaxed text-text-muted md:text-right" style={{ fontWeight: 400 }}>
          Impermeável nível militar. Isolamento térmico adaptativo com
          condutividade de 360° na zona cervical.
        </p>
      </div>

      {isActive &&
        ENGINEERING_HOTSPOTS.map((spot) => (
          <Hotspot key={spot.id} {...spot} />
        ))}
    </div>
  );
}
