import { COLORS, FONT, FPS } from "./theme";

/** Linked list / Spotify queue palette */
export const LL = {
  ...COLORS,
  /** Spotify green accent */
  spotify: "#1DB954",
  spotifySoft: "#D1FAE5",
  spotifyDark: "#191414",
  spotifyPanel: "#121212",
  spotifyCard: "#282828",
  /** Pointer / link arrows */
  pointer: "#38BDF8",
  pointerSoft: "#E0F2FE",
  /** Memory heap */
  heap: "#1E293B",
  heapBlock: "#334155",
  heapAddr: "#94A3B8",
  /** Array / CD side */
  array: "#F97316",
  arraySoft: "#FFEDD5",
  arrayFixed: "#DC2626",
  arrayFixedSoft: "#FEE2E2",
  /** Linked list side */
  list: "#8B5CF6",
  listSoft: "#EDE9FE",
  /** Node halves */
  dataHalf: "#16A34A",
  dataHalfSoft: "#DCFCE7",
  ptrHalf: "#3B82F6",
  ptrHalfSoft: "#DBEAFE",
  /** Code panel */
  codeBg: "#0F172A",
  codeInk: "#E2E8F0",
  codeAccent: "#38BDF8",
  codeKeyword: "#C4B5FD",
  codeType: "#34D399",
  codeComment: "#94A3B8",
  codeStruct: "#FBBF24",
  highlight: "#FBBF24",
} as const;

export { FONT, FPS };

/** Demo queue tracks */
export const QUEUE_TRACKS = [
  { id: 104, title: "Blinding Lights", artist: "The Weeknd", friend: "Alex" },
  { id: 217, title: "Levitating", artist: "Dua Lipa", friend: "Sam" },
  { id: 89, title: "As It Was", artist: "Harry Styles", friend: "Jordan" },
  { id: 331, title: "Flowers", artist: "Miley Cyrus", friend: "Riley" },
  { id: 156, title: "Anti-Hero", artist: "Taylor Swift", friend: "Casey" },
] as const;

/**
 * Storyboard ~2:00 (synced to voiceover)
 * 0:00–0:35  Part 1 — The Pitch (Spotify queue hook)
 * 0:35–1:15  Part 2 — Arrays vs Linked Lists
 * 1:15–2:00  Part 3 — Node structure + C code
 */
export const LL_SCENE = {
  pitch: { start: 0, duration: 1050 },
  arraysVs: { start: 1050, duration: 1200 },
  structure: { start: 2250, duration: 1350 },
} as const;

export const LL_TOTAL_FRAMES =
  LL_SCENE.structure.start + LL_SCENE.structure.duration;

export const clamp01 = (frame: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (frame - from) / (to - from)));
