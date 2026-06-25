import { ScrollTrigger } from "@/lib/gsap/registerGSAP";
import { FRAME_CONFIG, progressToFrameIndex } from "@/lib/frames";
import type { ScrollState } from "@/types";

export interface ScrollSequenceOptions {
  scrollContainer: HTMLElement;
  onUpdate: (state: ScrollState) => void;
  reducedMotion?: boolean;
}

export function mapProgressToState(progress: number): ScrollState {
  const clamped = Math.max(0, Math.min(1, progress));
  const isClimaxLocked = clamped >= 0.95;
  const frameProgress = isClimaxLocked ? 1 : clamped;
  const frameIndex = progressToFrameIndex(
    frameProgress,
    FRAME_CONFIG.totalFrames
  );

  let activeSection: ScrollState["activeSection"] = "hero";
  if (clamped >= 0.8) activeSection = "climax";
  else if (clamped >= 0.5) activeSection = "utility";
  else if (clamped >= 0.2) activeSection = "engineering";

  return {
    progress: clamped,
    frameIndex,
    activeSection,
    isClimaxLocked,
  };
}

export function createScrollSequence({
  scrollContainer,
  onUpdate,
  reducedMotion = false,
}: ScrollSequenceOptions): ScrollTrigger {
  if (reducedMotion) {
    const finalState = mapProgressToState(1);
    onUpdate(finalState);
    return ScrollTrigger.create({
      trigger: scrollContainer,
      start: "top top",
      end: "bottom bottom",
      onEnter: () => onUpdate(finalState),
    });
  }

  const trigger = ScrollTrigger.create({
    trigger: scrollContainer,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      onUpdate(mapProgressToState(self.progress));
    },
  });

  onUpdate(mapProgressToState(trigger.progress));

  return trigger;
}

export function killScrollTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}
