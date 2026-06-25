export type SectionId = "hero" | "engineering" | "utility" | "climax";

export interface ScrollSection {
  id: SectionId;
  start: number;
  end: number;
  frameStart: number;
  frameEnd: number;
}

export interface FrameConfig {
  totalFrames: number;
  basePath: string;
  extension: string;
  padLength: number;
}

export interface HotspotData {
  id: string;
  x: number;
  y: number;
  label: string;
  description: string;
}

export interface ScrollState {
  progress: number;
  frameIndex: number;
  activeSection: SectionId;
  isClimaxLocked: boolean;
}
