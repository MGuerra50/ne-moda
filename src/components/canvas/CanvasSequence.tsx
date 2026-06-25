"use client";

import { useEffect, useRef } from "react";
import { FRAME_CONFIG } from "@/lib/frames";
import { useScrollState } from "@/context/ScrollContext";
import { useFramePreload } from "@/hooks/useFramePreload";
import {
  drawFrameToCanvas,
  getImageForFrame,
  useCanvasResize,
} from "@/hooks/useCanvasDraw";

interface CanvasSequenceProps {
  onFirstFrameLoaded?: () => void;
}

export function CanvasSequence({ onFirstFrameLoaded }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { frameIndex } = useScrollState();
  const { images, imagesVersion, loadProgress, isReady, hasFirstFrame } =
    useFramePreload(FRAME_CONFIG);

  useCanvasResize(canvasRef, frameIndex, images, imagesVersion);

  useEffect(() => {
    if (hasFirstFrame) onFirstFrameLoaded?.();
  }, [hasFirstFrame, onFirstFrameLoaded]);

  useEffect(() => {
    if (!hasFirstFrame && !isReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = getImageForFrame(images, frameIndex);
    if (img) drawFrameToCanvas(canvas, img);
  }, [frameIndex, images, imagesVersion, hasFirstFrame, isReady]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-black">
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-hidden="true"
      />
      {!hasFirstFrame && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-black"
          role="status"
          aria-live="polite"
        >
          <span className="mb-4 text-xs tracking-[0.3em] text-white/60">
            CARREGANDO
          </span>
          <div className="h-px w-48 overflow-hidden bg-white/10">
            <div
              className="h-full bg-accent-orange transition-all duration-300"
              style={{ width: `${loadProgress * 100}%` }}
            />
          </div>
          <span className="mt-2 text-xs text-white/30">
            {Math.round(loadProgress * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
