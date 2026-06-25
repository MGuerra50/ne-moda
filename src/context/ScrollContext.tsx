"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ScrollState } from "@/types";

const initialState: ScrollState = {
  progress: 0,
  frameIndex: 0,
  activeSection: "hero",
  isClimaxLocked: false,
};

const ScrollContext = createContext<ScrollState>(initialState);
const ScrollUpdateContext = createContext<
  ((state: ScrollState) => void) | null
>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ScrollState>(initialState);

  const updateState = useCallback((next: ScrollState) => {
    setState(next);
  }, []);

  const value = useMemo(() => state, [state]);

  return (
    <ScrollUpdateContext.Provider value={updateState}>
      <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
    </ScrollUpdateContext.Provider>
  );
}

export function useScrollState() {
  return useContext(ScrollContext);
}

export function useScrollUpdate() {
  const update = useContext(ScrollUpdateContext);
  if (!update) {
    throw new Error("useScrollUpdate must be used within ScrollProvider");
  }
  return update;
}
