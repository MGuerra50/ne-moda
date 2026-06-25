"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGSAP } from "@/lib/gsap/registerGSAP";
import { useScrollState } from "@/context/ScrollContext";
import {
  UTILITY_TEXT_END_FRAME,
  UTILITY_TEXT_START_FRAME,
} from "@/lib/frames";

const HIDDEN = { opacity: 0, filter: "blur(12px)", y: 24 };
const VISIBLE = { opacity: 1, filter: "blur(0px)", y: 0 };

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isInUtilityTextRange(frameIndex: number) {
  return (
    frameIndex >= UTILITY_TEXT_START_FRAME &&
    frameIndex <= UTILITY_TEXT_END_FRAME
  );
}

export function UtilityOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const { frameIndex, progress } = useScrollState();

  const shouldShow = isInUtilityTextRange(frameIndex);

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
        { ...VISIBLE, duration: reduced ? 0.6 : 1, ease: "power2.out" }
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
  }, [shouldShow, frameIndex]);

  useEffect(() => {
    if (!shouldShow) return;
    const content = contentRef.current;
    if (!content) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      gsap.set(content, { y: 0 });
      return;
    }

    gsap.set(content, {
      y: (progress - 0.5) * -160,
    });
  }, [progress, shouldShow]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 opacity-0"
    >
      <div
        ref={contentRef}
        className="absolute left-6 top-[34%] max-w-md md:left-16 md:top-[50%] lg:left-24"
      >
        <p className="text-xs tracking-[0.3em] text-accent-cyan">UTILIDADE</p>
        <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-4xl">
          Mobilidade
          <br />
          <span className="text-accent-cyan">Sem Compromisso</span>
        </h2>
      </div>

      <div className="absolute left-6 top-[62%] max-w-xs md:left-auto md:right-16 md:top-[55%]">
        <p className="text-xs tracking-[0.2em] text-white/40 md:text-right">
          CALÇA NX-CARGO
        </p>
        <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-right">
          Construída para operar entre o asfalto e o vácuo urbano. Calça cargo
          com tecido utilitário de alta densidade, fibra neon ciano integrada
          para visibilidade tática. Articulações reforçadas nos joelhos para
          amplitude total de movimento.
        </p>
        <ul className="mt-4 space-y-2 text-xs tracking-wider text-white/50 md:text-right">
          <li>— 12 compartimentos selados</li>
          <li>— Cordura® 1000D reforçado</li>
          <li>— Trilha ciano de 48h autonomia</li>
        </ul>
      </div>
    </div>
  );
}
