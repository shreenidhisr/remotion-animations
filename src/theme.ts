export const COLORS = {
  bg: "#F5F5F3",
  bgSoft: "#EFEFEB",
  ink: "#1A1A1A",
  muted: "#5C5C5C",
  line: "#D4D4D0",
  client: "#2563EB",
  clientSoft: "#DBEAFE",
  nameNode: "#0F766E",
  nameNodeSoft: "#CCFBF1",
  dataNode: "#C2410C",
  dataNodeSoft: "#FFEDD5",
  blockA: "#7C3AED",
  blockB: "#DB2777",
  blockC: "#0891B2",
  replica: "#CA8A04",
  success: "#15803D",
  alert: "#DC2626",
  white: "#FFFFFF",
} as const;

export const FONT = {
  display: "Outfit",
  body: "IBM Plex Sans",
  mono: "IBM Plex Mono",
} as const;

/** 30 fps timeline helpers */
export const FPS = 30;

export const SCENE = {
  title: { start: 0, duration: 90 },
  glossary: { start: 90, duration: 240 },
  architecture: { start: 330, duration: 210 },
  write: { start: 540, duration: 390 },
  replicate: { start: 930, duration: 240 },
  read: { start: 1170, duration: 300 },
  fault: { start: 1470, duration: 270 },
  summary: { start: 1740, duration: 150 },
} as const;

export const TOTAL_FRAMES =
  SCENE.summary.start + SCENE.summary.duration; // 1890 ≈ 63s
