"use client";

import { useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap/registerGSAP";

const MAGNETIC_STRENGTH = 0.35;
const MAX_OFFSET = 12;

export function useMagneticButton<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) * MAGNETIC_STRENGTH;
    const y = (e.clientY - centerY) * MAGNETIC_STRENGTH;

    gsap.to(el, {
      x: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, x)),
      y: Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, y)),
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    });
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
