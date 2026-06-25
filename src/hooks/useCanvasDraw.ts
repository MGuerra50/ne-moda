"use client";

import { useCallback, useEffect, useRef } from "react";

export function getImageForFrame(
  images: (HTMLImageElement | null)[],
  frameIndex: number
): HTMLImageElement | null {
  if (images[frameIndex]) return images[frameIndex];

  for (let offset = 1; offset < images.length; offset++) {
    const before = frameIndex - offset;
    const after = frameIndex + offset;
    if (before >= 0 && images[before]) return images[before];
    if (after < images.length && images[after]) return images[after];
  }

  return null;
}

export function drawFrameToCanvas(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  if (w === 0 || h === 0) return;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const scale = Math.max(w / img.width, h / img.height);
  const x = (w - img.width * scale) / 2;
  const y = (h - img.height * scale) / 2;

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
}

export function useCanvasResize(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  frameIndex: number,
  images: (HTMLImageElement | null)[],
  imagesVersion: number
) {
  const frameIndexRef = useRef(frameIndex);
  frameIndexRef.current = frameIndex;

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = getImageForFrame(images, frameIndexRef.current);
    if (canvas && img) drawFrameToCanvas(canvas, img);
  }, [canvasRef, images]);

  useEffect(() => {
    redraw();
  }, [redraw, imagesVersion, frameIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => redraw());
    observer.observe(canvas);

    const onResize = () => redraw();
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [canvasRef, redraw]);
}
