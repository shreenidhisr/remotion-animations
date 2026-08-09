export const COLORS = {
  /** Paper / whiteboard */
  bg: "#FBF7EF",
  bgSoft: "#F3EDE2",
  ink: "#1F2937",
  muted: "#6B6459",
  line: "#C4B8A5",
  /** Marker pens */
  nameNode: "#1E40AF",
  nameNodeSoft: "#DBEAFE",
  nameNodeGlow: "#2563EB",
  dataNode: "#57534E",
  dataNodeSoft: "#E7E5E4",
  dataNodeActive: "#15803D",
  dataNodeActiveSoft: "#DCFCE7",
  block: "#EA580C",
  blockBright: "#CA8A04",
  blockSoft: "#FFEDD5",
  client: "#6D28D9",
  clientSoft: "#EDE9FE",
  alert: "#DC2626",
  alertSoft: "#FEE2E2",
  success: "#15803D",
  white: "#FFFEFA",
  pencil: "#44403C",
  // legacy aliases
  blockA: "#EA580C",
  blockB: "#F97316",
  blockC: "#CA8A04",
  replica: "#CA8A04",
  clientSoftLegacy: "#EDE9FE",
} as const;

export const FONT = {
  display: "Caveat",
  body: "Architects Daughter",
  mono: "Caveat",
  label: "Kalam",
} as const;

/** 30 fps timeline — storyboard 0:00–2:00 */
export const FPS = 30;

export const SCENE = {
  architecture: { start: 0, duration: 600 },
  split: { start: 600, duration: 600 },
  write: { start: 1200, duration: 900 },
  fault: { start: 2100, duration: 900 },
  read: { start: 3000, duration: 600 },
} as const;

export const TOTAL_FRAMES = SCENE.read.start + SCENE.read.duration;
