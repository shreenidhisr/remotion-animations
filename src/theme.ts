export const COLORS = {
  bg: "#F7F8FA",
  bgSoft: "#EEF1F5",
  ink: "#111827",
  muted: "#6B7280",
  line: "#D1D5DB",
  /** NameNode — deep blue (authority / index) */
  nameNode: "#1E3A8A",
  nameNodeSoft: "#DBEAFE",
  nameNodeGlow: "#3B82F6",
  /** DataNodes — neutral gray; green when active */
  dataNode: "#6B7280",
  dataNodeSoft: "#E5E7EB",
  dataNodeActive: "#16A34A",
  dataNodeActiveSoft: "#DCFCE7",
  /** Data blocks — bright orange / yellow for eye tracking */
  block: "#F97316",
  blockBright: "#FBBF24",
  blockSoft: "#FFEDD5",
  /** Client */
  client: "#5B21B6",
  clientSoft: "#EDE9FE",
  /** Alerts / failure */
  alert: "#DC2626",
  alertSoft: "#FEE2E2",
  success: "#15803D",
  white: "#FFFFFF",
  // legacy aliases used by older object helpers
  clientSoftLegacy: "#EDE9FE",
  blockA: "#F97316",
  blockB: "#FB923C",
  blockC: "#FBBF24",
  replica: "#FBBF24",
} as const;

export const FONT = {
  display: "Outfit",
  body: "IBM Plex Sans",
  mono: "IBM Plex Mono",
} as const;

/** 30 fps timeline — matches storyboard 0:00–2:00 */
export const FPS = 30;

export const SCENE = {
  /** Scene 1: Architecture Setup */
  architecture: { start: 0, duration: 600 }, // 0:00–0:20
  /** Scene 2: The Data Split */
  split: { start: 600, duration: 600 }, // 0:20–0:40
  /** Scene 3: The Write Process */
  write: { start: 1200, duration: 900 }, // 0:40–1:10
  /** Scene 4: Fault Tolerance via Replication */
  fault: { start: 2100, duration: 900 }, // 1:10–1:40
  /** Scene 5: Reading the Data */
  read: { start: 3000, duration: 600 }, // 1:40–2:00
} as const;

export const TOTAL_FRAMES =
  SCENE.read.start + SCENE.read.duration; // 3600 = 2:00
