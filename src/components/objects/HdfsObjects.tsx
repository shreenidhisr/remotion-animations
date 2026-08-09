import React from "react";
import { COLORS } from "../../theme";

type Props = {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  label?: string;
  highlight?: boolean;
};

const Label: React.FC<{ text: string; width?: number }> = ({
  text,
  width = 120,
}) => {
  if (!text) return null;
  return (
    <text
      x={width / 2}
      y={118}
      textAnchor="middle"
      fill={COLORS.ink}
      fontSize={13}
      fontFamily="IBM Plex Sans, sans-serif"
      fontWeight={600}
    >
      {text}
    </text>
  );
};

/** Client — machine that reads/writes files through the HDFS API */
export const ClientObject: React.FC<Props> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label = "Client",
  highlight,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <rect
      x={8}
      y={8}
      width={104}
      height={72}
      rx={10}
      fill={COLORS.clientSoft}
      stroke={COLORS.client}
      strokeWidth={highlight ? 3.5 : 2}
    />
    <rect x={20} y={20} width={80} height={44} rx={4} fill={COLORS.white} />
    <rect x={26} y={26} width={68} height={28} rx={2} fill={COLORS.client} opacity={0.15} />
    <path
      d="M34 78 H86"
      stroke={COLORS.client}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <rect x={48} y={78} width={24} height={6} rx={2} fill={COLORS.client} />
    <circle cx={96} cy={18} r={5} fill={COLORS.client} />
    <Label text={label} />
  </g>
);

/** NameNode — master that stores filesystem metadata (not file bytes) */
export const NameNodeObject: React.FC<Props & { pulse?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label = "NameNode",
  highlight,
  pulse = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    {pulse > 0 && (
      <circle
        cx={60}
        cy={48}
        r={48 + pulse * 12}
        fill="none"
        stroke={COLORS.nameNode}
        strokeWidth={2}
        opacity={0.35 * (1 - pulse)}
      />
    )}
    <rect
      x={12}
      y={10}
      width={96}
      height={86}
      rx={12}
      fill={COLORS.nameNodeSoft}
      stroke={COLORS.nameNode}
      strokeWidth={highlight ? 3.5 : 2}
    />
    <rect x={24} y={22} width={72} height={14} rx={3} fill={COLORS.nameNode} opacity={0.85} />
    <rect x={24} y={42} width={72} height={10} rx={2} fill={COLORS.white} />
    <rect x={24} y={56} width={48} height={10} rx={2} fill={COLORS.white} />
    <rect x={24} y={70} width={60} height={10} rx={2} fill={COLORS.white} />
    <text
      x={60}
      y={33}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={9}
      fontFamily="IBM Plex Mono, monospace"
      fontWeight={700}
    >
      META
    </text>
    <Label text={label} />
  </g>
);

/** DataNode — worker that stores actual block bytes on disk */
export const DataNodeObject: React.FC<
  Props & { failed?: boolean; active?: boolean; index?: number }
> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label,
  highlight,
  failed,
  active,
  index = 1,
}) => {
  const stroke = failed
    ? COLORS.alert
    : active
      ? COLORS.dataNodeActive
      : COLORS.dataNode;
  const fill = failed
    ? "#FEE2E2"
    : active
      ? COLORS.dataNodeActiveSoft
      : COLORS.dataNodeSoft;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={10}
        y={12}
        width={100}
        height={82}
        rx={10}
        fill={fill}
        stroke={stroke}
        strokeWidth={highlight || active ? 3.5 : 2}
        strokeDasharray={failed ? "6 4" : undefined}
      />
      {/* disk platters */}
      <ellipse
        cx={60}
        cy={40}
        rx={28}
        ry={10}
        fill={COLORS.white}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <ellipse
        cx={60}
        cy={52}
        rx={28}
        ry={10}
        fill={COLORS.white}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <ellipse
        cx={60}
        cy={64}
        rx={28}
        ry={10}
        fill={COLORS.white}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <circle cx={60} cy={40} r={4} fill={stroke} />
      <circle cx={60} cy={52} r={4} fill={stroke} />
      <circle cx={60} cy={64} r={4} fill={stroke} />
      {failed && (
        <g>
          <line
            x1={28}
            y1={28}
            x2={92}
            y2={78}
            stroke={COLORS.alert}
            strokeWidth={3}
          />
          <line
            x1={92}
            y1={28}
            x2={28}
            y2={78}
            stroke={COLORS.alert}
            strokeWidth={3}
          />
        </g>
      )}
      {active && !failed && (
        <circle cx={96} cy={20} r={6} fill={COLORS.dataNodeActive} />
      )}
      <Label text={label === undefined ? `DataNode ${index}` : label} />
    </g>
  );
};


type BlockProps = Props & {
  color?: string;
  letter?: string;
  compact?: boolean;
};

/** Block — contiguous chunk of a file (default 128 MB in HDFS) */
export const BlockObject: React.FC<BlockProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label,
  color = COLORS.blockA,
  letter = "B1",
  compact,
  highlight,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <rect
      x={0}
      y={0}
      width={compact ? 56 : 72}
      height={compact ? 40 : 52}
      rx={8}
      fill={color}
      stroke={highlight ? COLORS.ink : color}
      strokeWidth={highlight ? 3 : 0}
      opacity={0.92}
    />
    <rect
      x={8}
      y={8}
      width={compact ? 40 : 56}
      height={compact ? 10 : 12}
      rx={2}
      fill={COLORS.white}
      opacity={0.35}
    />
    <text
      x={compact ? 28 : 36}
      y={compact ? 28 : 34}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={compact ? 12 : 14}
      fontFamily="IBM Plex Mono, monospace"
      fontWeight={700}
    >
      {letter}
    </text>
    {label && (
      <text
        x={compact ? 28 : 36}
        y={compact ? 54 : 68}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize={11}
        fontFamily="IBM Plex Sans, sans-serif"
        fontWeight={600}
      >
        {label}
      </text>
    )}
  </g>
);

/** Replica — identical copy of a block on another DataNode */
export const ReplicaBadge: React.FC<{
  x?: number;
  y?: number;
  opacity?: number;
  scale?: number;
}> = ({ x = 0, y = 0, opacity = 1, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <rect
      width={70}
      height={24}
      rx={6}
      fill={COLORS.replica}
      opacity={0.95}
    />
    <text
      x={35}
      y={16}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={11}
      fontFamily="IBM Plex Sans, sans-serif"
      fontWeight={700}
    >
      replica
    </text>
  </g>
);

/** File — logical file the client sees; HDFS splits it into blocks */
export const FileObject: React.FC<Props & { name?: string }> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  name = "report.csv",
  highlight,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M20 8 H70 L92 30 V100 H20 Z"
      fill={COLORS.white}
      stroke={highlight ? COLORS.ink : "#9CA3AF"}
      strokeWidth={highlight ? 3 : 2}
    />
    <path d="M70 8 V30 H92" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth={2} />
    <rect x={32} y={48} width={48} height={6} rx={2} fill={COLORS.blockA} />
    <rect x={32} y={60} width={48} height={6} rx={2} fill={COLORS.blockB} />
    <rect x={32} y={72} width={32} height={6} rx={2} fill={COLORS.blockC} />
    {name ? (
      <text
        x={56}
        y={120}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize={12}
        fontFamily="IBM Plex Mono, monospace"
        fontWeight={600}
      >
        {name}
      </text>
    ) : null}
  </g>
);

/** Heartbeat — periodic “I’m alive” signal from DataNode → NameNode */
export const HeartbeatObject: React.FC<{
  x?: number;
  y?: number;
  opacity?: number;
  scale?: number;
}> = ({ x = 0, y = 0, opacity = 1, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M4 22 C4 12 16 8 28 16 C40 8 52 12 52 22 C52 36 28 48 28 48 C28 48 4 36 4 22 Z"
      fill={COLORS.alert}
    />
    <polyline
      points="12,26 22,26 26,18 32,34 36,26 44,26"
      fill="none"
      stroke={COLORS.white}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

/** Block report — DataNode tells NameNode which blocks it holds */
export const BlockReportObject: React.FC<Props> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label = "Block Report",
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <rect
      x={0}
      y={0}
      width={100}
      height={70}
      rx={8}
      fill={COLORS.white}
      stroke={COLORS.muted}
      strokeWidth={2}
    />
    <text
      x={50}
      y={18}
      textAnchor="middle"
      fill={COLORS.muted}
      fontSize={10}
      fontFamily="IBM Plex Sans, sans-serif"
      fontWeight={700}
    >
      BLOCK REPORT
    </text>
    <rect x={14} y={28} width={16} height={12} rx={2} fill={COLORS.blockA} />
    <rect x={36} y={28} width={16} height={12} rx={2} fill={COLORS.blockB} />
    <rect x={58} y={28} width={16} height={12} rx={2} fill={COLORS.blockC} />
    <rect x={14} y={48} width={72} height={6} rx={2} fill={COLORS.line} />
    {label ? (
      <text
        x={50}
        y={88}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize={12}
        fontFamily="IBM Plex Sans, sans-serif"
        fontWeight={600}
      >
        {label}
      </text>
    ) : null}
  </g>
);

/** Arrow / packet traveling along a path */
export const PacketDot: React.FC<{
  x: number;
  y: number;
  color?: string;
  r?: number;
  opacity?: number;
}> = ({ x, y, color = COLORS.client, r = 7, opacity = 1 }) => (
  <circle cx={x} cy={y} r={r} fill={color} opacity={opacity} />
);
