"use client";

import { useEffect, useRef, useState } from "react";
import type { FrameConfig } from "@/types";
import {
  BATCH_SIZE,
  getFramePath,
  PRIORITY_FRAME_RANGES,
} from "@/lib/frames";

function buildLoadOrder(totalFrames: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>();

  const addRange = (start: number, end: number) => {
    for (let i = start; i <= end; i++) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  };

  for (const range of PRIORITY_FRAME_RANGES) {
    addRange(range.start, range.end);
  }

  for (let i = 0; i < totalFrames; i++) {
    if (!seen.has(i)) order.push(i);
  }

  return order;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load frame: ${src}`));
    img.src = src;
  });
}

export function useFramePreload(config: FrameConfig) {
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array(config.totalFrames).fill(null)
  );
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [imagesVersion, setImagesVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const images = imagesRef.current;
    const order = buildLoadOrder(config.totalFrames);
    let loaded = 0;

    const loadBatch = async (startIdx: number) => {
      const batch = order.slice(startIdx, startIdx + BATCH_SIZE);
      if (batch.length === 0) {
        if (!cancelled) {
          setIsReady(true);
          setLoadProgress(1);
          setImagesVersion((v) => v + 1);
        }
        return;
      }

      await Promise.all(
        batch.map(async (frameIndex) => {
          try {
            const src = getFramePath(config, frameIndex);
            const img = await loadImage(src);
            if (!cancelled) {
              images[frameIndex] = img;
              loaded++;
              setLoadProgress(loaded / config.totalFrames);
              if (frameIndex === 0) setHasFirstFrame(true);
            }
          } catch {
            if (!cancelled) {
              loaded++;
              setLoadProgress(loaded / config.totalFrames);
            }
          }
        })
      );

      if (!cancelled) {
        setImagesVersion((v) => v + 1);
        await loadBatch(startIdx + BATCH_SIZE);
      }
    };

    loadBatch(0);

    return () => {
      cancelled = true;
    };
  }, [config]);

  return {
    images: imagesRef.current,
    imagesVersion,
    loadProgress,
    isReady,
    hasFirstFrame,
  };
}
