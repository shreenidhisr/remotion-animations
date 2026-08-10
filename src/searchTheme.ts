import { COLORS, FONT, FPS } from "./theme";

/** Search animation palette */
export const SEARCH = {
  ...COLORS,
  /** 3Blue1Brown channel intro */
  b1bBg: "#1c1c1c",
  b1bInk: "#F3F4F6",
  b1bMuted: "#9CA3AF",
  b1bBlue1: "#4A90D9",
  b1bBlue2: "#5BA3E8",
  b1bBlue3: "#6BB5F0",
  b1bBrown: "#C9A227",
  /** Unvisited cell */
  cell: "#E5E7EB",
  cellInk: "#374151",
  /** Currently checking */
  active: "#3B82F6",
  activeSoft: "#DBEAFE",
  /** Found / success */
  found: "#16A34A",
  foundSoft: "#DCFCE7",
  /** Eliminated / out of range */
  eliminated: "#D1D5DB",
  eliminatedInk: "#9CA3AF",
  /** Target highlight */
  target: "#F97316",
  targetSoft: "#FFEDD5",
  /** Binary search midpoint */
  mid: "#8B5CF6",
  midSoft: "#EDE9FE",
  codeBg: "#1E293B",
  codeInk: "#E2E8F0",
  codeAccent: "#38BDF8",
  codeKeyword: "#C4B5FD",
  codeComment: "#94A3B8",
  highlight: "#FBBF24",
} as const;

export { FONT, FPS };

/**
 * Storyboard ~2:10
 * 0:00–0:15  welcome
 * 0:15–0:45  linear intuition (no name yet)
 * 0:45–1:00  reveal: linear search
 * 1:00–1:25  linear search C code walkthrough
 * 1:25–1:50  sorted array → can we optimize?
 * 1:50–2:10  binary search animation
 */
export const SEARCH_SCENE = {
  welcome: { start: 0, duration: 450 },
  linearIntuition: { start: 450, duration: 900 },
  linearReveal: { start: 1350, duration: 450 },
  linearCode: { start: 1800, duration: 750 },
  binaryIntro: { start: 2550, duration: 750 },
  binarySearch: { start: 3300, duration: 600 },
} as const;

export const SEARCH_TOTAL_FRAMES =
  SEARCH_SCENE.binarySearch.start + SEARCH_SCENE.binarySearch.duration;

/** Demo array: sorted for binary search scenes */
export const DEMO_ARRAY = [3, 7, 12, 18, 22, 31, 45, 50] as const;
export const DEMO_TARGET = 22;
