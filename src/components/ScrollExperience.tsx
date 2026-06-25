"use client";

import { useCallback, useRef, useState } from "react";
import { ScrollProvider, useScrollUpdate } from "@/context/ScrollContext";
import { CanvasSequence } from "@/components/canvas/CanvasSequence";
import { GlassHeader } from "@/components/layout/GlassHeader";
import { LuxuryFooter } from "@/components/layout/LuxuryFooter";
import { HeroOverlay } from "@/components/sections/HeroOverlay";
import { EngineeringOverlay } from "@/components/sections/EngineeringOverlay";
import { UtilityOverlay } from "@/components/sections/UtilityOverlay";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { useCanvasScroll } from "@/hooks/useCanvasScroll";
import { SCROLL_HEIGHT_VH } from "@/lib/frames";

function ScrollController() {
  const scrollContainerRef = useRef<HTMLElement>(null);
  const updateScroll = useScrollUpdate();
  const [scrollEnabled, setScrollEnabled] = useState(false);

  const handleFirstFrameLoaded = useCallback(() => {
    setScrollEnabled(true);
  }, []);

  useCanvasScroll({
    scrollContainerRef,
    onUpdate: updateScroll,
    enabled: scrollEnabled,
  });

  return (
    <>
      <CanvasSequence onFirstFrameLoaded={handleFirstFrameLoaded} />

      <main
        ref={scrollContainerRef}
        className="relative z-10 w-full text-white"
        style={{ minHeight: `${SCROLL_HEIGHT_VH}vh` }}
      >
        <GlassHeader />

        <div className="pointer-events-none fixed inset-0 z-10">
          <HeroOverlay />
          <EngineeringOverlay />
          <UtilityOverlay />
        </div>

        <div className="relative">
          <section className="h-screen" aria-hidden="true" />
          <section className="h-screen" aria-hidden="true" />
          <section className="h-screen" aria-hidden="true" />
          <section className="h-screen" aria-hidden="true" />
        </div>

        <CheckoutPanel />
        <LuxuryFooter />
      </main>
    </>
  );
}

export function ScrollExperience() {
  return (
    <ScrollProvider>
      <ScrollController />
    </ScrollProvider>
  );
}
