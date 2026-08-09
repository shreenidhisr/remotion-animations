import React from "react";
import { interpolate } from "remotion";
import { COLORS, FONT } from "../theme";

/** Deterministic wobble so sketches feel hand-drawn but stable across frames */
export function wobble(
  seed: number,
  amount = 6,
): { dx: number; dy: number } {
  const a = Math.sin(seed * 12.9898) * 43758.5453;
  const b = Math.sin(seed * 78.233) * 23421.631;
  const fx = a - Math.floor(a);
  const fy = b - Math.floor(b);
  return {
    dx: (fx - 0.5) * 2 * amount,
    dy: (fy - 0.5) * 2 * amount,
  };
}

/** Irregular rounded-ish rectangle path (hand-sketched box) */
export function sketchRectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  seed = 1,
  jag = 5,
): string {
  const corners = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as const;

  const pts: string[] = [];
  for (let i = 0; i < 4; i++) {
    const [cx, cy] = corners[i];
    const next = corners[(i + 1) % 4];
    const steps = 3;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const px = cx + (next[0] - cx) * t;
      const py = cy + (next[1] - cy) * t;
      const j = wobble(seed + i * 10 + s, jag);
      // less wobble near corners
      const edge = Math.min(t, 1 - t) * 2;
      pts.push(
        `${s === 0 && i === 0 ? "M" : "L"} ${px + j.dx * edge} ${py + j.dy * edge}`,
      );
    }
  }
  return `${pts.join(" ")} Z`;
}

export function clamp01(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Stroke that draws itself on like a pen */
export const DrawnPath: React.FC<{
  d: string;
  color?: string;
  width?: number;
  progress: number;
  length?: number;
  dash?: string;
  opacity?: number;
  fill?: string;
}> = ({
  d,
  color = COLORS.ink,
  width = 3,
  progress,
  length = 1200,
  dash,
  opacity = 1,
  fill = "none",
}) => {
  const drawn = Math.max(0, Math.min(1, progress));
  return (
    <path
      d={d}
      fill={fill}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash ?? `${length}`}
      strokeDashoffset={length * (1 - drawn)}
      opacity={opacity}
    />
  );
};

/** Hand-sketched server / box with optional fill wash */
export const SketchBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  stroke: string;
  fill?: string;
  seed?: number;
  progress: number;
  labelProgress?: number;
  fontSize?: number;
  strokeWidth?: number;
}> = ({
  x,
  y,
  w,
  h,
  label,
  stroke,
  fill = "none",
  seed = 1,
  progress,
  labelProgress,
  fontSize = 28,
  strokeWidth = 3.5,
}) => {
  const d = sketchRectPath(x, y, w, h, seed, 7);
  const lp = labelProgress ?? progress;
  return (
    <g>
      {fill !== "none" && progress > 0.55 && (
        <path d={d} fill={fill} opacity={0.22 * Math.min(1, (progress - 0.55) / 0.45)} />
      )}
      <DrawnPath
        d={d}
        color={stroke}
        width={strokeWidth}
        progress={progress}
        length={Math.max(800, (w + h) * 2.4)}
      />
      <HandText
        x={x + w / 2}
        y={y + h / 2 + fontSize * 0.35}
        text={label}
        color={stroke}
        fontSize={fontSize}
        progress={lp}
        anchor="middle"
      />
    </g>
  );
};

/** Text that appears as if handwritten (character cascade) */
export const HandText: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  fontSize?: number;
  progress: number;
  anchor?: "start" | "middle" | "end";
  fontFamily?: string;
  weight?: number;
}> = ({
  x,
  y,
  text,
  color = COLORS.ink,
  fontSize = 28,
  progress,
  anchor = "start",
  fontFamily = `${FONT.display}, cursive`,
  weight = 600,
}) => {
  const visible = Math.floor(progress * text.length);
  const shown = text.slice(0, Math.max(0, visible));
  if (!shown) return null;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={color}
      fontSize={fontSize}
      fontFamily={fontFamily}
      fontWeight={weight}
      opacity={Math.min(1, progress * 1.2)}
    >
      {shown}
    </text>
  );
};

/** Scribble underline under a title */
export const ScribbleLine: React.FC<{
  x: number;
  y: number;
  width: number;
  progress: number;
  color?: string;
  seed?: number;
}> = ({ x, y, width, progress, color = COLORS.ink, seed = 3 }) => {
  const j1 = wobble(seed, 4);
  const j2 = wobble(seed + 1, 5);
  const j3 = wobble(seed + 2, 3);
  const d = `M ${x} ${y + j1.dy} Q ${x + width * 0.35} ${y + j2.dy - 4} ${x + width * 0.55} ${y + j3.dy + 2} T ${x + width} ${y + j1.dx * 0.2}`;
  return (
    <DrawnPath d={d} color={color} width={2.5} progress={progress} length={width * 1.3} />
  );
};

/** Small marker dots traveling along a line (heartbeat) */
export const TravelDot: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color?: string;
  r?: number;
}> = ({ x1, y1, x2, y2, t, color = COLORS.nameNodeGlow, r = 5 }) => {
  const tt = ((t % 1) + 1) % 1;
  return (
    <circle
      cx={x1 + (x2 - x1) * tt}
      cy={y1 + (y2 - y1) * tt}
      r={r}
      fill={color}
      opacity={0.85}
    />
  );
};

/** Paper ruled background hint */
export const PaperBackdrop: React.FC = () => (
  <g opacity={0.35}>
    {Array.from({ length: 18 }).map((_, i) => (
      <line
        key={i}
        x1={40}
        y1={120 + i * 52}
        x2={1880}
        y2={120 + i * 52}
        stroke={COLORS.line}
        strokeWidth={1}
      />
    ))}
    <line
      x1={140}
      y1={40}
      x2={140}
      y2={1040}
      stroke="#E8A0A0"
      strokeWidth={1.5}
      opacity={0.5}
    />
  </g>
);
