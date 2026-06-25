import type { FrameConfig, ScrollSection } from "@/types";

/**
 * Central frame configuration.
 * Replace assets in /public/frames/mannequin/ with your exported video frames.
 * FFmpeg example: ffmpeg -i input.mp4 -vf fps=24 frame_%04d.webp
 */
export const FRAME_CONFIG: FrameConfig = {
  totalFrames: 240,
  basePath: "/frames/mannequin/frame_",
  extension: ".webp",
  padLength: 4,
};

export const SCROLL_SECTIONS: readonly ScrollSection[] = [
  { id: "hero", start: 0.0, end: 0.2, frameStart: 0, frameEnd: 48 },
  { id: "engineering", start: 0.2, end: 0.5, frameStart: 48, frameEnd: 120 },
  { id: "utility", start: 0.5, end: 0.8, frameStart: 120, frameEnd: 192 },
  { id: "climax", start: 0.8, end: 1.0, frameStart: 192, frameEnd: 239 },
] as const;

/** Total scroll height of the main container in viewport units */
export const SCROLL_HEIGHT_VH = 500;

export const PRIORITY_FRAME_RANGES = [
  { start: 0, end: 29 },
  { start: FRAME_CONFIG.totalFrames - 20, end: FRAME_CONFIG.totalFrames - 1 },
] as const;

/** Hero copy visible from frame_0001 through frame_0041 (0-based indices) */
export const HERO_TEXT_START_FRAME = 0;
export const HERO_TEXT_END_FRAME = 40;

/** Utility copy visible during cargo pants sequence (frame_0121 – frame_0193) */
export const UTILITY_TEXT_START_FRAME = 120;
export const UTILITY_TEXT_END_FRAME = 192;

export const BATCH_SIZE = 14;

export function getFramePath(config: FrameConfig, index: number): string {
  const padded = String(index + 1).padStart(config.padLength, "0");
  return `${config.basePath}${padded}${config.extension}`;
}

export function progressToFrameIndex(
  progress: number,
  totalFrames: number
): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(
    totalFrames - 1,
    Math.floor(clamped * (totalFrames - 1))
  );
}

export function getActiveSection(progress: number): ScrollSection {
  const section =
    SCROLL_SECTIONS.find((s) => progress >= s.start && progress < s.end) ??
    SCROLL_SECTIONS[SCROLL_SECTIONS.length - 1];
  return section;
}

export const ENGINEERING_HOTSPOTS = [
  {
    id: "heating-fibers",
    x: 62,
    y: 38,
    label: "Fibras de Aquecimento Ativo",
    description:
      "Malha condutiva integrada com regulação térmica de precisão para ambientes extremos.",
  },
  {
    id: "leather-collar",
    x: 48,
    y: 28,
    label: "Couro Italiano Tratado",
    description:
      "Acabamento manual com costuras reforçadas e iluminação neon embutida na gola.",
  },
  {
    id: "neon-trim",
    x: 72,
    y: 45,
    label: "Trilha Neon Laranja",
    description:
      "Fibra óptica flexível com intensidade ajustável e vida útil de 50.000 horas.",
  },
] as const;
