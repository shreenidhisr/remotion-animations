export const COLORS = {
  bg: "#F5F5F3",
  bgSoft: "#EFEFEB",
  ink: "#1A1A1A",
  muted: "#5C5C5C",
  line: "#D4D4D0",
  /** Client */
  client: "#5B21B6",
  clientSoft: "#EDE9FE",
  /** NameNode — deep blue (authority / index) */
  nameNode: "#1E3A8A",
  nameNodeSoft: "#DBEAFE",
  nameNodeGlow: "#3B82F6",
  /** DataNodes — neutral gray; green when active */
  dataNode: "#6B7280",
  dataNodeSoft: "#E5E7EB",
  dataNodeActive: "#16A34A",
  dataNodeActiveSoft: "#DCFCE7",
  /** Data blocks — bright orange / yellow */
  block: "#F97316",
  blockBright: "#FBBF24",
  blockSoft: "#FFEDD5",
  blockA: "#F97316",
  blockB: "#FB923C",
  blockC: "#FBBF24",
  replica: "#FBBF24",
  success: "#15803D",
  alert: "#DC2626",
  alertSoft: "#FEE2E2",
  white: "#FFFFFF",
} as const;

export const FONT = {
  display: "Outfit",
  body: "IBM Plex Sans",
  mono: "IBM Plex Mono",
} as const;

/** 30 fps — storyboard 0:00–2:00 */
export const FPS = 30;

export const SCENE = {
  architecture: { start: 0, duration: 600 }, // 0:00–0:20
  split: { start: 600, duration: 600 }, // 0:20–0:40
  write: { start: 1200, duration: 900 }, // 0:40–1:10
  fault: { start: 2100, duration: 900 }, // 1:10–1:40
  read: { start: 3000, duration: 600 }, // 1:40–2:00
} as const;

export const TOTAL_FRAMES = SCENE.read.start + SCENE.read.duration;
