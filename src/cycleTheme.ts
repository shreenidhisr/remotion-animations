import { COLORS, FONT, FPS } from "./theme";

/** Reuse shared brand tokens; add cycle-detection semantics */
export const CYCLE = {
  ...COLORS,
  whiteNode: "#9CA3AF",
  whiteNodeSoft: "#F3F4F6",
  grayNode: "#EA580C",
  grayNodeSoft: "#FFEDD5",
  blackNode: "#15803D",
  blackNodeSoft: "#DCFCE7",
  edge: "#374151",
  backEdge: "#DC2626",
  codeBg: "#1E293B",
  codeInk: "#E2E8F0",
  codeAccent: "#38BDF8",
  codeKeyword: "#C4B5FD",
  codeComment: "#94A3B8",
  highlight: "#FBBF24",
} as const;

export { FONT, FPS };

/**
 * Storyboard ~2:00
 * 0:00–0:20 intuition
 * 0:20–0:45 three colors
 * 0:45–1:20 code walkthrough
 * 1:20–2:00 DFS animation catches the cycle
 */
export const CYCLE_SCENE = {
  intuition: { start: 0, duration: 600 },
  colors: { start: 600, duration: 750 },
  code: { start: 1350, duration: 1050 },
  dfs: { start: 2400, duration: 1200 },
} as const;

export const CYCLE_TOTAL_FRAMES =
  CYCLE_SCENE.dfs.start + CYCLE_SCENE.dfs.duration;
