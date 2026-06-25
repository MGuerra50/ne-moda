"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGSAP } from "@/lib/gsap/registerGSAP";
import { useScrollState } from "@/context/ScrollContext";
import {
  HERO_TEXT_END_FRAME,
  HERO_TEXT_START_FRAME,
} from "@/lib/frames";

const HIDDEN = { opacity: 0, filter: "blur(12px)", y: 24 };
const VISIBLE = { opacity: 1, filter: "blur(0px)", y: 0 };

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isInHeroTextRange(frameIndex: number) {
  return (
    frameIndex >= HERO_TEXT_START_FRAME &&
    frameIndex <= HERO_TEXT_END_FRAME
  );
}

export function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const hasMountedRef = useRef(false);
  const { frameIndex } = useScrollState();

  const shouldShow = isInHeroTextRange(frameIndex);

  useGSAP(() => {
    registerGSAP();
    const el = containerRef.current;
    if (!el) return;
    gsap.set(el, prefersReducedMotion() ? { opacity: 0, y: 24 } : HIDDEN);
  }, []);

  useEffect(() => {
    registerGSAP();
    const el = containerRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();

    if (shouldShow && !isVisibleRef.current) {
      isVisibleRef.current = true;
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        reduced ? { opacity: 0, y: 20 } : HIDDEN,
        {
          ...VISIBLE,
          duration: reduced ? 0.6 : hasMountedRef.current ? 1 : 1.2,
          ease: "power2.out",
          delay: hasMountedRef.current ? 0 : 0.3,
        }
      );
    } else if (!shouldShow && isVisibleRef.current) {
      isVisibleRef.current = false;
      gsap.killTweensOf(el);
      gsap.to(el, {
        ...(reduced
          ? { opacity: 0, y: 16 }
          : { opacity: 0, filter: "blur(8px)", y: 16 }),
        duration: 0.55,
        ease: "power2.in",
      });
    }

    hasMountedRef.current = true;
  }, [shouldShow, frameIndex]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 opacity-0"
    >
      <p className="mb-4 text-xs tracking-[0.4em] text-accent-orange" style={{ fontWeight: 700 }}>
        EDIÇÃO LIMITADA — 2026
      </p>
      <h1 className="max-w-4xl text-center text-5xl font-light tracking-tight text-white md:text-7xl">
        O Futuro
        <br />
        <span className="text-white/90">Veste Preto</span>
      </h1>
      <p className="mt-6 max-w-md text-center text-[17px] leading-relaxed tracking-wide text-white/50" style={{ fontWeight: 400 }}>
        Jaqueta tática de couro com circuitos de aquecimento ativo.
        Construída para a cidade e para o desconhecido.
      </p>
      <p className="mt-12 text-xs tracking-[0.3em] text-white/30">
        ROLE PARA EXPLORAR
      </p>
    </div>
  );
}
