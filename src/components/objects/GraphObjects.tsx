import React from "react";
import { CYCLE, FONT } from "../../cycleTheme";

export type NodePaint = "white" | "gray" | "black" | "alert";

const paintStyles: Record<
  NodePaint,
  { fill: string; stroke: string; label: string }
> = {
  white: {
    fill: CYCLE.white,
    stroke: CYCLE.whiteNode,
    label: CYCLE.ink,
  },
  gray: {
    fill: CYCLE.grayNodeSoft,
    stroke: CYCLE.grayNode,
    label: CYCLE.grayNode,
  },
  black: {
    fill: CYCLE.blackNodeSoft,
    stroke: CYCLE.blackNode,
    label: CYCLE.blackNode,
  },
  alert: {
    fill: CYCLE.alertSoft,
    stroke: CYCLE.alert,
    label: CYCLE.alert,
  },
};

/** Graph vertex with 3-color DFS paint */
export const GraphNode: React.FC<{
  x: number;
  y: number;
  label: string;
  paint?: NodePaint;
  scale?: number;
  pulse?: number;
  opacity?: number;
}> = ({
  x,
  y,
  label,
  paint = "white",
  scale = 1,
  pulse = 0,
  opacity = 1,
}) => {
  const s = paintStyles[paint];
  const r = 36 * scale;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
      {pulse > 0 ? (
        <circle
          r={r + 10 + pulse * 14}
          fill="none"
          stroke={s.stroke}
          strokeWidth={2}
          opacity={0.35 * (1 - pulse)}
        />
      ) : null}
      <circle
        r={r}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth={3.5}
        filter="url(#graphShadow)"
      />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fill={s.label}
        fontSize={28}
        fontFamily={`${FONT.display}, sans-serif`}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
};

/** Directed edge between two points (centers) */
export const GraphEdge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  progress?: number;
  label?: string;
  bend?: number;
  opacity?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  color = CYCLE.edge,
  width = 3,
  dashed = false,
  progress = 1,
  label,
  bend = 0,
  opacity = 1,
}) => {
  if (progress <= 0) return null;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  // inset for node radius ~36
  const inset = 42;
  const sx = x1 + ux * inset;
  const sy = y1 + uy * inset;
  const ex = x2 - ux * inset;
  const ey = y2 - uy * inset;

  const mx = (sx + ex) / 2 - uy * bend;
  const my = (sy + ey) / 2 + ux * bend;

  const path =
    bend === 0
      ? `M ${sx} ${sy} L ${ex} ${ey}`
      : `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;

  // arrow head at end
  const angle = bend === 0 ? Math.atan2(ey - sy, ex - sx) : Math.atan2(ey - my, ex - mx);
  const ah = 14;
  const a1x = ex - Math.cos(angle - 0.4) * ah;
  const a1y = ey - Math.sin(angle - 0.4) * ah;
  const a2x = ex - Math.cos(angle + 0.4) * ah;
  const a2y = ey - Math.sin(angle + 0.4) * ah;

  return (
    <g opacity={opacity * Math.min(1, progress)}>
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "8 7" : undefined}
        strokeLinecap="round"
        pathLength={100}
        strokeDashoffset={bend === 0 && !dashed ? 100 * (1 - progress) : undefined}
        style={
          bend === 0 && !dashed
            ? undefined
            : { opacity: Math.min(1, progress) }
        }
      />
      <path
        d={`M ${ex} ${ey} L ${a1x} ${a1y} L ${a2x} ${a2y} Z`}
        fill={color}
      />
      {label ? (
        <text
          x={mx}
          y={my - 12}
          textAnchor="middle"
          fill={color}
          fontSize={14}
          fontFamily={`${FONT.mono}, monospace`}
          fontWeight={700}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const GraphDefs: React.FC = () => (
  <defs>
    <filter id="graphShadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.1" />
    </filter>
  </defs>
);

/** Color legend chip */
export const ColorSwatch: React.FC<{
  paint: NodePaint;
  title: string;
  detail: string;
  x: number;
  y: number;
  opacity?: number;
}> = ({ paint, title, detail, x, y, opacity = 1 }) => {
  const s = paintStyles[paint];
  return (
    <g opacity={opacity} transform={`translate(${x} ${y})`}>
      <rect
        width={420}
        height={88}
        rx={16}
        fill={CYCLE.white}
        stroke={CYCLE.line}
        strokeWidth={1.5}
        filter="url(#graphShadow)"
      />
      <circle cx={48} cy={44} r={26} fill={s.fill} stroke={s.stroke} strokeWidth={3} />
      <text
        x={92}
        y={38}
        fill={CYCLE.ink}
        fontSize={20}
        fontFamily={`${FONT.display}, sans-serif`}
        fontWeight={700}
      >
        {title}
      </text>
      <text
        x={92}
        y={64}
        fill={CYCLE.muted}
        fontSize={15}
        fontFamily={`${FONT.body}, sans-serif`}
      >
        {detail}
      </text>
    </g>
  );
};
