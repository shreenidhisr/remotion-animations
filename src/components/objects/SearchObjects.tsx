import React from "react";
import { interpolate } from "remotion";
import { FONT, SEARCH } from "../../searchTheme";

export const SearchDefs: React.FC = () => (
  <defs>
    <filter id="cellShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.1" />
    </filter>
    <marker
      id="arrowDown"
      markerWidth="8"
      markerHeight="8"
      refX="4"
      refY="4"
      orient="auto"
    >
      <path d="M0,0 L8,4 L0,8 Z" fill={SEARCH.active} />
    </marker>
  </defs>
);

export type CellState = "default" | "active" | "checked" | "found" | "eliminated";

const cellColors: Record<
  CellState,
  { fill: string; stroke: string; text: string }
> = {
  default: { fill: SEARCH.cell, stroke: SEARCH.line, text: SEARCH.cellInk },
  active: {
    fill: SEARCH.activeSoft,
    stroke: SEARCH.active,
    text: SEARCH.active,
  },
  checked: { fill: SEARCH.white, stroke: SEARCH.muted, text: SEARCH.muted },
  found: {
    fill: SEARCH.foundSoft,
    stroke: SEARCH.found,
    text: SEARCH.found,
  },
  eliminated: {
    fill: SEARCH.eliminated,
    stroke: SEARCH.eliminatedInk,
    text: SEARCH.eliminatedInk,
  },
};

export const ArrayCell: React.FC<{
  x: number;
  y: number;
  value: number;
  index: number;
  state?: CellState;
  width?: number;
  height?: number;
  opacity?: number;
  pulse?: number;
  showIndex?: boolean;
}> = ({
  x,
  y,
  value,
  index,
  state = "default",
  width = 88,
  height = 88,
  opacity = 1,
  pulse = 0,
  showIndex = true,
}) => {
  const c = cellColors[state];
  const scale = 1 + pulse * 0.06;

  return (
    <g
      opacity={opacity}
      transform={`translate(${x} ${y}) scale(${scale})`}
      style={{ transformOrigin: `${width / 2}px ${height / 2}px` }}
    >
      <rect
        width={width}
        height={height}
        rx={14}
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth={state === "active" || state === "found" ? 3 : 2}
        filter="url(#cellShadow)"
      />
      <text
        x={width / 2}
        y={height / 2 + 8}
        textAnchor="middle"
        fill={c.text}
        fontSize={28}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        {value}
      </text>
      {showIndex ? (
        <text
          x={width / 2}
          y={height + 22}
          textAnchor="middle"
          fill={SEARCH.muted}
          fontSize={14}
          fontFamily={`${FONT.mono}, monospace`}
          fontWeight={600}
        >
          [{index}]
        </text>
      ) : null}
    </g>
  );
};

export const TargetBadge: React.FC<{
  x: number;
  y: number;
  target: number;
  opacity?: number;
}> = ({ x, y, target, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <rect
      width={160}
      height={52}
      rx={12}
      fill={SEARCH.targetSoft}
      stroke={SEARCH.target}
      strokeWidth={2}
    />
    <text
      x={80}
      y={22}
      textAnchor="middle"
      fill={SEARCH.target}
      fontSize={13}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      FIND
    </text>
    <text
      x={80}
      y={42}
      textAnchor="middle"
      fill={SEARCH.ink}
      fontSize={22}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {target}
    </text>
  </g>
);

export const PointerArrow: React.FC<{
  x: number;
  y: number;
  label: string;
  color?: string;
  opacity?: number;
}> = ({ x, y, label, color = SEARCH.active, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <line
      x1={44}
      y1={0}
      x2={44}
      y2={28}
      stroke={color}
      strokeWidth={3}
      markerEnd="url(#arrowDown)"
    />
    <text
      x={44}
      y={-8}
      textAnchor="middle"
      fill={color}
      fontSize={15}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {label}
    </text>
  </g>
);

export const RangeBracket: React.FC<{
  startX: number;
  endX: number;
  y: number;
  label: string;
  color?: string;
  opacity?: number;
  progress?: number;
}> = ({
  startX,
  endX,
  y,
  label,
  color = SEARCH.mid,
  opacity = 1,
  progress = 1,
}) => {
  const w = (endX - startX) * progress;
  return (
    <g opacity={opacity}>
      <path
        d={`M ${startX} ${y} L ${startX} ${y + 12} L ${startX + w} ${y + 12} L ${startX + w} ${y}`}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <text
        x={startX + w / 2}
        y={y + 32}
        textAnchor="middle"
        fill={color}
        fontSize={14}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
};

/** Horizontal array row */
export const ArrayRow: React.FC<{
  values: readonly number[];
  cellWidth?: number;
  gap?: number;
  originX?: number;
  originY?: number;
  getState?: (index: number) => CellState;
  showIndices?: boolean;
  cellOpacity?: (index: number) => number;
}> = ({
  values,
  cellWidth = 88,
  gap = 12,
  originX = 0,
  originY = 0,
  getState,
  showIndices = true,
  cellOpacity,
}) => {
  const step = cellWidth + gap;
  return (
    <g transform={`translate(${originX} ${originY})`}>
      {values.map((v, i) => (
        <ArrayCell
          key={i}
          x={i * step}
          y={0}
          value={v}
          index={i}
          state={getState?.(i) ?? "default"}
          width={cellWidth}
          showIndex={showIndices}
          opacity={cellOpacity?.(i) ?? 1}
        />
      ))}
    </g>
  );
};

export function arrayLayout(
  count: number,
  cellWidth = 88,
  gap = 12,
  canvasWidth = 1920,
) {
  const step = cellWidth + gap;
  const totalW = count * cellWidth + (count - 1) * gap;
  const originX = (canvasWidth - totalW) / 2;
  return { step, originX, totalW };
}

export function clamp01(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
