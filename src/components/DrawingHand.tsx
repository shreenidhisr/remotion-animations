import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import { wobble } from "./HandSketch";

/** Point along a sketched rectangle perimeter (progress 0→1) */
export function pointOnRectPerimeter(
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
): { x: number; y: number; angle: number } {
  const p = Math.max(0, Math.min(1, t));
  const peri = 2 * (w + h);
  let d = p * peri;
  if (d <= w) {
    return { x: x + d, y, angle: 0 };
  }
  d -= w;
  if (d <= h) {
    return { x: x + w, y: y + d, angle: 90 };
  }
  d -= h;
  if (d <= w) {
    return { x: x + w - d, y: y + h, angle: 180 };
  }
  d -= w;
  return { x, y: y + h - d, angle: 270 };
}

/** Point along a straight segment */
export function pointOnLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number,
): { x: number; y: number; angle: number } {
  const p = Math.max(0, Math.min(1, t));
  return {
    x: x1 + (x2 - x1) * p,
    y: y1 + (y2 - y1) * p,
    angle: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
  };
}

/** Quadratic bezier sample */
export function pointOnQuad(
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  t: number,
): { x: number; y: number; angle: number } {
  const p = Math.max(0, Math.min(1, t));
  const u = 1 - p;
  const x = u * u * x1 + 2 * u * p * cx + p * p * x2;
  const y = u * u * y1 + 2 * u * p * cy + p * p * y2;
  const dx = 2 * u * (cx - x1) + 2 * p * (x2 - cx);
  const dy = 2 * u * (cy - y1) + 2 * p * (y2 - cy);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

export function isDrawing(progress: number) {
  return progress > 0.02 && progress < 0.98;
}

/**
 * Realistic right hand holding a whiteboard marker.
 * Marker tip is anchored at (0, 0).
 */
export const HandWithMarker: React.FC<{
  x: number;
  y: number;
  /** 0–1 draw progress — used for opacity + micro bob */
  progress: number;
  markerColor?: string;
  scale?: number;
  /** degrees, tip direction hint */
  angle?: number;
  /** hide after stroke finishes */
  visible?: boolean;
}> = ({
  x,
  y,
  progress,
  markerColor = COLORS.ink,
  scale = 1,
  angle = 25,
  visible,
}) => {
  const frame = useCurrentFrame();
  const active = visible ?? isDrawing(progress);
  const opacity = active
    ? interpolate(progress, [0, 0.08, 0.9, 1], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  if (opacity < 0.02) return null;

  const bob = Math.sin(frame / 4.5) * 2.2;
  const j = wobble(frame * 0.15, 1.6);
  const tipPressure = 1 + Math.sin(frame / 3) * 0.015;

  return (
    <g
      transform={`translate(${x + j.dx} ${y + bob + j.dy}) rotate(${angle - 55}) scale(${scale * tipPressure})`}
      opacity={opacity}
      style={{ pointerEvents: "none" }}
    >
      {/* soft contact shadow on paper */}
      <ellipse cx={18} cy={10} rx={42} ry={14} fill="#000" opacity={0.1} />

      {/* forearm / sleeve */}
      <path
        d="M 78 95
           C 110 130, 145 175, 168 230
           L 118 250
           C 95 195, 70 145, 52 115 Z"
        fill="#2C4A6E"
      />
      <path
        d="M 78 95
           C 110 130, 145 175, 168 230
           L 118 250
           C 95 195, 70 145, 52 115 Z"
        fill="#1E3350"
        opacity={0.25}
      />

      {/* shirt cuff */}
      <path
        d="M 52 100 C 62 88, 88 92, 92 108 C 78 118, 58 116, 52 100 Z"
        fill="#F5F0E8"
        stroke="#D6D0C4"
        strokeWidth={1.5}
      />

      {/* palm back */}
      <path
        d="M 28 42
           C 18 55, 16 78, 28 98
           C 42 118, 78 122, 98 108
           C 112 96, 118 72, 108 52
           C 96 30, 58 24, 28 42 Z"
        fill="#E8B892"
      />
      {/* palm shading */}
      <path
        d="M 40 55
           C 36 70, 38 88, 48 100
           C 62 110, 82 108, 92 96
           C 88 78, 78 58, 58 50 Z"
        fill="#D49A72"
        opacity={0.35}
      />

      {/* thumb */}
      <path
        d="M 22 58
           C 8 52, -2 62, 4 78
           C 10 92, 24 96, 34 88
           C 30 74, 28 64, 22 58 Z"
        fill="#E8B892"
      />
      <path
        d="M 10 68 C 8 76, 14 84, 24 84"
        fill="none"
        stroke="#C88860"
        strokeWidth={1.2}
        opacity={0.5}
      />

      {/* index finger (holding marker) */}
      <path
        d="M 48 38
           C 42 18, 48 2, 62 -4
           C 74 -8, 84 2, 82 18
           C 80 32, 70 42, 58 46 Z"
        fill="#E8B892"
      />
      {/* middle finger */}
      <path
        d="M 68 44
           C 72 22, 82 8, 96 6
           C 108 4, 116 16, 112 30
           C 108 44, 94 52, 80 52 Z"
        fill="#E8B892"
      />
      {/* ring finger */}
      <path
        d="M 86 52
           C 96 36, 110 28, 122 32
           C 132 36, 134 50, 126 60
           C 116 70, 98 68, 88 60 Z"
        fill="#E0A882"
      />
      {/* pinky */}
      <path
        d="M 98 68
           C 110 58, 124 58, 132 66
           C 138 72, 136 84, 126 88
           C 114 92, 100 84, 98 68 Z"
        fill="#D49A72"
      />

      {/* knuckle lines */}
      <path
        d="M 55 70 Q 70 78 88 74"
        fill="none"
        stroke="#C88860"
        strokeWidth={1.1}
        opacity={0.45}
      />
      <path
        d="M 50 82 Q 68 90 86 86"
        fill="none"
        stroke="#C88860"
        strokeWidth={1}
        opacity={0.35}
      />

      {/* marker body — tip at origin */}
      <g transform="rotate(-18)">
        {/* barrel */}
        <rect
          x={-7}
          y={-8}
          width={14}
          height={78}
          rx={3}
          fill="#F4F1EA"
          stroke="#B0A89A"
          strokeWidth={1.2}
        />
        {/* color band */}
        <rect x={-7} y={8} width={14} height={14} fill={markerColor} />
        {/* label strip */}
        <rect
          x={-5}
          y={28}
          width={10}
          height={28}
          rx={1}
          fill="#FFF"
          opacity={0.7}
        />
        {/* tip shoulder */}
        <path
          d="M -7 -8 L -4 -18 L 4 -18 L 7 -8 Z"
          fill="#2A2A2A"
        />
        {/* felt tip */}
        <path
          d="M -3.2 -18 L 0 -28 L 3.2 -18 Z"
          fill={markerColor}
        />
        {/* tip highlight */}
        <path
          d="M -1.2 -18 L 0 -25 L 0.8 -18 Z"
          fill="#fff"
          opacity={0.35}
        />
        {/* end cap */}
        <rect
          x={-8}
          y={68}
          width={16}
          height={12}
          rx={3}
          fill={markerColor}
        />
      </g>

      {/* tiny ink blot at tip */}
      <circle cx={0} cy={0} r={2.2} fill={markerColor} opacity={0.55} />
    </g>
  );
};

/** Pick the first actively-drawing job and render one hand on its tip */
export const ActiveDrawingHand: React.FC<{
  jobs: Array<{
    progress: number;
    point: { x: number; y: number; angle?: number };
    color?: string;
    scale?: number;
  }>;
}> = ({ jobs }) => {
  const active =
    jobs.find((j) => isDrawing(j.progress)) ??
    jobs.find((j) => j.progress > 0 && j.progress < 1);

  if (!active || active.progress <= 0) return null;

  return (
    <HandWithMarker
      x={active.point.x}
      y={active.point.y}
      progress={active.progress}
      markerColor={active.color ?? COLORS.ink}
      angle={active.point.angle ?? 25}
      scale={active.scale ?? 1.05}
      visible
    />
  );
};
