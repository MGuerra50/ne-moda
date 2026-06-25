"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { registerGSAP, ScrollTrigger } from "@/lib/gsap/registerGSAP";
import {
  createScrollSequence,
  mapProgressToState,
} from "@/lib/gsap/scrollSequence";
import type { ScrollState } from "@/types";

interface UseCanvasScrollOptions {
  scrollContainerRef: React.RefObject<HTMLElement | null>;
  onUpdate: (state: ScrollState) => void;
  enabled?: boolean;
}

export function useCanvasScroll({
  scrollContainerRef,
  onUpdate,
  enabled = true,
}: UseCanvasScrollOptions) {
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  useGSAP(
    () => {
      if (!enabled) return;

      registerGSAP();

      const scrollContainer = scrollContainerRef.current;
      if (!scrollContainer) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        onUpdateRef.current(mapProgressToState(1));
      }

      const trigger = createScrollSequence({
        scrollContainer,
        reducedMotion,
        onUpdate: (state) => onUpdateRef.current(state),
      });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        onUpdateRef.current(mapProgressToState(trigger.progress));
      });

      return () => {
        trigger.kill();
      };
    },
    { dependencies: [enabled, scrollContainerRef] }
  );

  useEffect(() => {
    registerGSAP();
  }, []);
}
