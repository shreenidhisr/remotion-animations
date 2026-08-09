import React from "react";
import {
  Activity,
  Box,
  Copy,
  Database,
  FileSpreadsheet,
  HardDrive,
  Monitor,
  Server,
} from "lucide-react";
import { COLORS, FONT } from "../../theme";

type Props = {
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  label?: string;
  highlight?: boolean;
};

const Label: React.FC<{ text: string; width?: number; y?: number }> = ({
  text,
  width = 120,
  y = 118,
}) => {
  if (!text) return null;
  return (
    <text
      x={width / 2}
      y={y}
      textAnchor="middle"
      fill={COLORS.ink}
      fontSize={13}
      fontFamily={`${FONT.body}, sans-serif`}
      fontWeight={600}
    >
      {text}
    </text>
  );
};

/** Card plate behind a Lucide icon */
const IconCard: React.FC<{
  stroke: string;
  fill: string;
  highlight?: boolean;
  failed?: boolean;
  children: React.ReactNode;
  width?: number;
  height?: number;
}> = ({
  stroke,
  fill,
  highlight,
  failed,
  children,
  width = 104,
  height = 86,
}) => (
  <g>
    <rect
      x={8}
      y={8}
      width={width}
      height={height}
      rx={14}
      fill={fill}
      stroke={stroke}
      strokeWidth={highlight ? 3.5 : 2.25}
      strokeDasharray={failed ? "6 4" : undefined}
    />
    <g transform="translate(36 30)">{children}</g>
  </g>
);

/** Client — laptop/monitor that reads/writes through the HDFS API */
export const ClientObject: React.FC<Props> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  label = "Client",
  highlight,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <IconCard
      stroke={COLORS.client}
      fill={COLORS.clientSoft}
      highlight={highlight}
    >
      <Monitor size={48} color={COLORS.client} strokeWidth={2.25} />
    </IconCard>
    <Label text={label} />
  </g>
);

/** NameNode — metadata authority (Lucide Database) */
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
        cy={50}
        r={48 + pulse * 14}
        fill="none"
        stroke={COLORS.nameNodeGlow}
        strokeWidth={2}
        opacity={0.35 * (1 - pulse)}
      />
    )}
    <IconCard
      stroke={COLORS.nameNode}
      fill={COLORS.nameNodeSoft}
      highlight={highlight}
      height={92}
    >
      <Database size={48} color={COLORS.nameNode} strokeWidth={2.25} />
    </IconCard>
    <text
      x={60}
      y={28}
      textAnchor="middle"
      fill={COLORS.nameNode}
      fontSize={9}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      META
    </text>
    <Label text={label} y={122} />
  </g>
);

/** DataNode — worker disk (Lucide HardDrive / Server) */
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
    ? COLORS.alertSoft
    : active
      ? COLORS.dataNodeActiveSoft
      : COLORS.dataNodeSoft;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <IconCard
        stroke={stroke}
        fill={fill}
        highlight={highlight || active}
        failed={failed}
      >
        {failed ? (
          <Server size={48} color={stroke} strokeWidth={2.25} />
        ) : (
          <HardDrive size={48} color={stroke} strokeWidth={2.25} />
        )}
      </IconCard>
      {active && !failed && (
        <circle cx={98} cy={20} r={7} fill={COLORS.dataNodeActive} />
      )}
      {failed && (
        <g>
          <line
            x1={28}
            y1={28}
            x2={92}
            y2={78}
            stroke={COLORS.alert}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <line
            x1={92}
            y1={28}
            x2={28}
            y2={78}
            stroke={COLORS.alert}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        </g>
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

/** Block — Lucide Box chunk of a file */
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
}) => {
  const w = compact ? 64 : 80;
  const h = compact ? 56 : 68;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={12}
        fill={color}
        stroke={highlight ? COLORS.ink : color}
        strokeWidth={highlight ? 3 : 0}
      />
      <g
        transform={`translate(${compact ? 20 : 28} ${compact ? 14 : 18})`}
        style={{ color: COLORS.white }}
      >
        <Box size={compact ? 24 : 28} color={COLORS.white} strokeWidth={2.25} />
      </g>
      <text
        x={w / 2}
        y={compact ? 48 : 58}
        textAnchor="middle"
        fill={COLORS.white}
        fontSize={compact ? 11 : 13}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        {letter}
      </text>
      {label && (
        <text
          x={w / 2}
          y={h + 16}
          textAnchor="middle"
          fill={COLORS.ink}
          fontSize={11}
          fontFamily={`${FONT.body}, sans-serif`}
          fontWeight={600}
        >
          {label}
        </text>
      )}
    </g>
  );
};

/** Replica badge — Lucide Copy */
export const ReplicaBadge: React.FC<{
  x?: number;
  y?: number;
  opacity?: number;
  scale?: number;
}> = ({ x = 0, y = 0, opacity = 1, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <rect width={86} height={28} rx={8} fill={COLORS.replica} />
    <g transform="translate(8 6)">
      <Copy size={16} color={COLORS.white} strokeWidth={2.5} />
    </g>
    <text
      x={54}
      y={18}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={11}
      fontFamily={`${FONT.body}, sans-serif`}
      fontWeight={700}
    >
      replica
    </text>
  </g>
);

/** File — Lucide FileSpreadsheet */
export const FileObject: React.FC<Props & { name?: string }> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
  name = "report.csv",
  highlight,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <IconCard
      stroke={highlight ? COLORS.ink : COLORS.muted}
      fill={COLORS.white}
      highlight={highlight}
      height={96}
    >
      <FileSpreadsheet size={48} color={COLORS.block} strokeWidth={2.25} />
    </IconCard>
    <rect x={28} y={88} width={14} height={6} rx={2} fill={COLORS.blockA} />
    <rect x={46} y={88} width={14} height={6} rx={2} fill={COLORS.blockB} />
    <rect x={64} y={88} width={14} height={6} rx={2} fill={COLORS.blockC} />
    {name ? (
      <text
        x={60}
        y={128}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize={12}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={600}
      >
        {name}
      </text>
    ) : null}
  </g>
);

/** Heartbeat — Lucide Activity */
export const HeartbeatObject: React.FC<{
  x?: number;
  y?: number;
  opacity?: number;
  scale?: number;
}> = ({ x = 0, y = 0, opacity = 1, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <circle cx={22} cy={22} r={22} fill={COLORS.alertSoft} />
    <g transform="translate(10 10)">
      <Activity size={24} color={COLORS.alert} strokeWidth={2.5} />
    </g>
  </g>
);

/** Block report card */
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
      width={120}
      height={78}
      rx={12}
      fill={COLORS.white}
      stroke={COLORS.muted}
      strokeWidth={2}
    />
    <g transform="translate(12 14)">
      <HardDrive size={22} color={COLORS.dataNode} strokeWidth={2.25} />
    </g>
    <text
      x={70}
      y={30}
      fill={COLORS.muted}
      fontSize={10}
      fontFamily={`${FONT.body}, sans-serif`}
      fontWeight={700}
    >
      BLOCK REPORT
    </text>
    <rect x={14} y={48} width={18} height={12} rx={3} fill={COLORS.blockA} />
    <rect x={38} y={48} width={18} height={12} rx={3} fill={COLORS.blockB} />
    <rect x={62} y={48} width={18} height={12} rx={3} fill={COLORS.blockC} />
    {label ? (
      <text
        x={60}
        y={96}
        textAnchor="middle"
        fill={COLORS.ink}
        fontSize={12}
        fontFamily={`${FONT.body}, sans-serif`}
        fontWeight={600}
      >
        {label}
      </text>
    ) : null}
  </g>
);

/** Packet traveling along a path */
export const PacketDot: React.FC<{
  x: number;
  y: number;
  color?: string;
  r?: number;
  opacity?: number;
}> = ({ x, y, color = COLORS.client, r = 7, opacity = 1 }) => (
  <circle cx={x} cy={y} r={r} fill={color} opacity={opacity} />
);
