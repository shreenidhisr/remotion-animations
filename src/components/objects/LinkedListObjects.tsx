import React from "react";
import { interpolate } from "remotion";
import { FONT, LL } from "../../linkedListTheme";

export const LLDefs: React.FC = () => (
  <defs>
    <filter id="llShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.15" />
    </filter>
    <filter id="llGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <marker
      id="ptrArrow"
      markerWidth="10"
      markerHeight="10"
      refX="8"
      refY="5"
      orient="auto"
    >
      <path d="M0,0 L10,5 L0,10 Z" fill={LL.pointer} />
    </marker>
    <marker
      id="ptrArrowPurple"
      markerWidth="10"
      markerHeight="10"
      refX="8"
      refY="5"
      orient="auto"
    >
      <path d="M0,0 L10,5 L0,10 Z" fill={LL.list} />
    </marker>
    <linearGradient id="spotifyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#1DB954" />
      <stop offset="100%" stopColor="#1ed760" />
    </linearGradient>
  </defs>
);

/** Spotify-style phone frame */
export const PhoneFrame: React.FC<{
  x: number;
  y: number;
  children?: React.ReactNode;
  opacity?: number;
  scale?: number;
}> = ({ x, y, children, opacity = 1, scale = 1 }) => (
  <g
    opacity={opacity}
    transform={`translate(${x} ${y}) scale(${scale})`}
    filter="url(#llShadow)"
  >
    <rect
      x={0}
      y={0}
      width={340}
      height={620}
      rx={36}
      fill={LL.spotifyDark}
      stroke="#333"
      strokeWidth={3}
    />
    <rect x={120} y={14} width={100} height={6} rx={3} fill="#444" />
    <rect
      x={12}
      y={36}
      width={316}
      height={572}
      rx={24}
      fill={LL.spotifyPanel}
    />
    {children}
  </g>
);

/** Single track row in Up Next queue */
export const QueueTrackRow: React.FC<{
  x: number;
  y: number;
  trackId: number;
  title: string;
  artist: string;
  isPlaying?: boolean;
  opacity?: number;
  highlight?: number;
  width?: number;
}> = ({
  x,
  y,
  trackId,
  title,
  artist,
  isPlaying = false,
  opacity = 1,
  highlight = 0,
  width = 292,
}) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <rect
      width={width}
      height={64}
      rx={10}
      fill={
        highlight > 0
          ? `rgba(29,185,84,${0.12 + highlight * 0.15})`
          : isPlaying
            ? LL.spotifyCard
            : "transparent"
      }
      stroke={highlight > 0 ? LL.spotify : "transparent"}
      strokeWidth={highlight > 0 ? 2 : 0}
    />
    <rect
      x={12}
      y={10}
      width={44}
      height={44}
      rx={6}
      fill={LL.spotifyCard}
    />
    <text
      x={22}
      y={38}
      fill={LL.spotify}
      fontSize={11}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      #{trackId}
    </text>
    {isPlaying ? (
      <g transform="translate(68, 22)">
        {[0, 6, 12].map((dx, i) => (
          <rect
            key={i}
            x={dx}
            y={-8 + (i === 1 ? 4 : 0)}
            width={4}
            height={16 - (i === 1 ? 8 : 0)}
            rx={1}
            fill={LL.spotify}
          />
        ))}
      </g>
    ) : null}
    <text
      x={68}
      y={28}
      fill="#fff"
      fontSize={14}
      fontFamily={`${FONT.body}, sans-serif`}
      fontWeight={600}
    >
      {title.length > 22 ? title.slice(0, 20) + "…" : title}
    </text>
    <text
      x={68}
      y={48}
      fill="#b3b3b3"
      fontSize={12}
      fontFamily={`${FONT.body}, sans-serif`}
    >
      {artist}
    </text>
  </g>
);

/** Friend notification bubble */
export const FriendAddBubble: React.FC<{
  x: number;
  y: number;
  friend: string;
  track: string;
  opacity?: number;
}> = ({ x, y, friend, track, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <rect
      width={220}
      height={52}
      rx={14}
      fill={LL.white}
      stroke={LL.spotify}
      strokeWidth={2}
      filter="url(#llShadow)"
    />
    <circle cx={26} cy={26} r={16} fill={LL.spotifySoft} />
    <text
      x={26}
      y={31}
      textAnchor="middle"
      fill={LL.spotify}
      fontSize={14}
      fontWeight={700}
      fontFamily={`${FONT.body}, sans-serif`}
    >
      {friend[0]}
    </text>
    <text
      x={50}
      y={22}
      fill={LL.ink}
      fontSize={12}
      fontWeight={700}
      fontFamily={`${FONT.body}, sans-serif`}
    >
      {friend} added
    </text>
    <text
      x={50}
      y={38}
      fill={LL.muted}
      fontSize={11}
      fontFamily={`${FONT.mono}, monospace`}
    >
      {track.length > 18 ? track.slice(0, 16) + "…" : track}
    </text>
  </g>
);

/** Error dialog (array limitation) */
export const ErrorDialog: React.FC<{
  x: number;
  y: number;
  opacity?: number;
  shake?: number;
}> = ({ x, y, opacity = 1, shake = 0 }) => (
  <g
    opacity={opacity}
    transform={`translate(${x + shake * Math.sin(shake * 0.8) * 4} ${y})`}
  >
    <rect
      width={380}
      height={120}
      rx={14}
      fill={LL.arrayFixedSoft}
      stroke={LL.arrayFixed}
      strokeWidth={2.5}
      filter="url(#llShadow)"
    />
    <text
      x={24}
      y={36}
      fill={LL.arrayFixed}
      fontSize={16}
      fontWeight={700}
      fontFamily={`${FONT.mono}, monospace`}
    >
      ⚠ Error
    </text>
    <text
      x={24}
      y={64}
      fill={LL.ink}
      fontSize={14}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={600}
    >
      You must decide exactly how many
    </text>
    <text
      x={24}
      y={86}
      fill={LL.ink}
      fontSize={14}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={600}
    >
      songs you want to play right now.
    </text>
  </g>
);

/** CD mixtape visual */
export const CDMixtape: React.FC<{
  x: number;
  y: number;
  tracks: number;
  maxTracks: number;
  opacity?: number;
  showFull?: boolean;
}> = ({ x, y, tracks, maxTracks, opacity = 1, showFull = false }) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <rect
      width={200}
      height={200}
      rx={12}
      fill={LL.arraySoft}
      stroke={LL.array}
      strokeWidth={2}
    />
    <text
      x={100}
      y={32}
      textAnchor="middle"
      fill={LL.array}
      fontSize={13}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      MIXTAPE CD
    </text>
    <circle cx={100} cy={110} r={60} fill="#1a1a1a" stroke="#444" strokeWidth={2} />
    <circle cx={100} cy={110} r={18} fill="#333" />
    <circle cx={100} cy={110} r={6} fill="#666" />
    {/* Track slots */}
    {Array.from({ length: maxTracks }).map((_, i) => {
      const row = Math.floor(i / 5);
      const col = i % 5;
      const filled = i < tracks;
      const over = showFull && i >= maxTracks - 1;
      return (
        <rect
          key={i}
          x={20 + col * 32}
          y={175 + row * 0}
          width={28}
          height={8}
          rx={2}
          fill={
            over
              ? LL.arrayFixed
              : filled
                ? LL.array
                : LL.line
          }
          opacity={filled || over ? 1 : 0.4}
        />
      );
    })}
    <text
      x={100}
      y={196}
      textAnchor="middle"
      fill={showFull ? LL.arrayFixed : LL.muted}
      fontSize={11}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {tracks}/{maxTracks} tracks · FIXED
    </text>
  </g>
);

/** Contiguous memory block (array) */
export const ContiguousMemory: React.FC<{
  x: number;
  y: number;
  slots: number;
  filled: number;
  slotW?: number;
  slotH?: number;
  label?: string;
  opacity?: number;
  highlightOverflow?: boolean;
}> = ({
  x,
  y,
  slots,
  filled,
  slotW = 72,
  slotH = 56,
  label = "contiguous RAM",
  opacity = 1,
  highlightOverflow = false,
}) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <text
      x={0}
      y={-12}
      fill={LL.heapAddr}
      fontSize={12}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={600}
    >
      {label}
    </text>
    {Array.from({ length: slots }).map((_, i) => {
      const isFilled = i < filled;
      const isOverflow = highlightOverflow && i === slots - 1;
      return (
        <g key={i} transform={`translate(${i * (slotW + 4)} 0)`}>
          <rect
            width={slotW}
            height={slotH}
            rx={6}
            fill={
              isOverflow
                ? LL.arrayFixedSoft
                : isFilled
                  ? LL.arraySoft
                  : LL.heapBlock
            }
            stroke={
              isOverflow
                ? LL.arrayFixed
                : isFilled
                  ? LL.array
                  : LL.heapAddr
            }
            strokeWidth={isOverflow ? 2.5 : 1.5}
            strokeDasharray={isFilled ? "0" : "4 3"}
          />
          <text
            x={slotW / 2}
            y={slotH / 2 + 5}
            textAnchor="middle"
            fill={isFilled ? LL.array : LL.heapAddr}
            fontSize={13}
            fontFamily={`${FONT.mono}, monospace`}
            fontWeight={700}
          >
            {isFilled ? `T${i + 1}` : "—"}
          </text>
          <text
            x={slotW / 2}
            y={slotH + 16}
            textAnchor="middle"
            fill={LL.heapAddr}
            fontSize={9}
            fontFamily={`${FONT.mono}, monospace`}
          >
            0x{(0x7f0000 + i * 0x48).toString(16).toUpperCase()}
          </text>
        </g>
      );
    })}
  </g>
);

/** Scattered heap memory block */
export const HeapBlock: React.FC<{
  x: number;
  y: number;
  addr: string;
  trackId: number;
  opacity?: number;
  pulse?: number;
  w?: number;
  h?: number;
}> = ({
  x,
  y,
  addr,
  trackId,
  opacity = 1,
  pulse = 0,
  w = 100,
  h = 64,
}) => {
  const scale = 1 + pulse * 0.05;
  return (
    <g
      opacity={opacity}
      transform={`translate(${x} ${y}) scale(${scale})`}
      style={{ transformOrigin: `${w / 2}px ${h / 2}px` }}
    >
      <rect
        width={w}
        height={h}
        rx={8}
        fill={LL.heapBlock}
        stroke={LL.list}
        strokeWidth={2}
        filter="url(#llShadow)"
      />
      <text
        x={w / 2}
        y={22}
        textAnchor="middle"
        fill={LL.list}
        fontSize={11}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        track_id: {trackId}
      </text>
      <text
        x={w / 2}
        y={42}
        textAnchor="middle"
        fill={LL.heapAddr}
        fontSize={10}
        fontFamily={`${FONT.mono}, monospace`}
      >
        @ {addr}
      </text>
      <text
        x={w / 2}
        y={h + 14}
        textAnchor="middle"
        fill={LL.heapAddr}
        fontSize={9}
        fontFamily={`${FONT.mono}, monospace`}
      >
        heap alloc
      </text>
    </g>
  );
};

/** Linked list node — split data / pointer */
export const LinkedNode: React.FC<{
  x: number;
  y: number;
  trackId: number;
  addr: string;
  nextAddr?: string | null;
  opacity?: number;
  highlight?: "data" | "ptr" | "both" | "none";
  scale?: number;
  showLabels?: boolean;
}> = ({
  x,
  y,
  trackId,
  addr,
  nextAddr = null,
  opacity = 1,
  highlight = "none",
  scale = 1,
  showLabels = true,
}) => {
  const w = 280;
  const h = 80;
  const half = w / 2;

  return (
    <g
      opacity={opacity}
      transform={`translate(${x} ${y}) scale(${scale})`}
      filter="url(#llShadow)"
    >
      {showLabels ? (
        <text
          x={half}
          y={-14}
          textAnchor="middle"
          fill={LL.heapAddr}
          fontSize={11}
          fontFamily={`${FONT.mono}, monospace`}
          fontWeight={600}
        >
          Node @ {addr}
        </text>
      ) : null}
      <rect
        width={w}
        height={h}
        rx={12}
        fill={LL.white}
        stroke={LL.line}
        strokeWidth={2}
      />
      {/* Data half */}
      <rect
        x={0}
        y={0}
        width={half}
        height={h}
        rx={12}
        fill={
          highlight === "data" || highlight === "both"
            ? LL.dataHalfSoft
            : LL.white
        }
        stroke={
          highlight === "data" || highlight === "both"
            ? LL.dataHalf
            : "transparent"
        }
        strokeWidth={2.5}
      />
      <line x1={half} y1={0} x2={half} y2={h} stroke={LL.line} strokeWidth={2} />
      {/* Pointer half */}
      <rect
        x={half}
        y={0}
        width={half}
        height={h}
        rx={12}
        fill={
          highlight === "ptr" || highlight === "both"
            ? LL.ptrHalfSoft
            : LL.white
        }
        stroke={
          highlight === "ptr" || highlight === "both"
            ? LL.ptrHalf
            : "transparent"
        }
        strokeWidth={2.5}
      />
      <text
        x={half / 2}
        y={28}
        textAnchor="middle"
        fill={LL.dataHalf}
        fontSize={11}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        Song Data
      </text>
      <text
        x={half / 2}
        y={52}
        textAnchor="middle"
        fill={LL.ink}
        fontSize={18}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        #{trackId}
      </text>
      <text
        x={half + half / 2}
        y={28}
        textAnchor="middle"
        fill={LL.ptrHalf}
        fontSize={11}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        next →
      </text>
      <text
        x={half + half / 2}
        y={52}
        textAnchor="middle"
        fill={nextAddr ? LL.pointer : LL.muted}
        fontSize={14}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        {nextAddr ?? "NULL"}
      </text>
    </g>
  );
};

/** Curved pointer arrow between nodes */
export const NodePointerArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity?: number;
  progress?: number;
  color?: string;
  label?: string;
}> = ({
  x1,
  y1,
  x2,
  y2,
  opacity = 1,
  progress = 1,
  color = LL.pointer,
  label,
}) => {
  const midX = (x1 + x2) / 2;
  const midY = Math.min(y1, y2) - 30;
  const pathLen = Math.hypot(x2 - x1, y2 - y1) + 40;
  const dashOffset = pathLen * (1 - progress);

  return (
    <g opacity={opacity}>
      <path
        d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={pathLen}
        strokeDashoffset={dashOffset}
        markerEnd={progress > 0.85 ? "url(#ptrArrow)" : undefined}
        filter="url(#llGlow)"
      />
      {label && progress > 0.5 ? (
        <text
          x={midX}
          y={midY - 8}
          textAnchor="middle"
          fill={color}
          fontSize={12}
          fontFamily={`${FONT.mono}, monospace`}
          fontWeight={700}
          opacity={interpolate(progress, [0.5, 1], [0, 1])}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Horizontal pointer between adjacent nodes */
export const HorizontalPtr: React.FC<{
  x1: number;
  y: number;
  x2: number;
  opacity?: number;
  progress?: number;
}> = ({ x1, y, x2, opacity = 1, progress = 1 }) => {
  const len = x2 - x1;
  return (
    <g opacity={opacity}>
      <line
        x1={x1}
        y1={y}
        x2={x1 + len * progress}
        y2={y}
        stroke={LL.pointer}
        strokeWidth={3}
        markerEnd={progress > 0.9 ? "url(#ptrArrow)" : undefined}
      />
      <text
        x={(x1 + x2) / 2}
        y={y - 12}
        textAnchor="middle"
        fill={LL.pointer}
        fontSize={11}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
        opacity={progress}
      >
        next*
      </text>
    </g>
  );
};

/** Reserved empty memory block */
export const ReservedBlock: React.FC<{
  x: number;
  y: number;
  size: number;
  opacity?: number;
  label?: string;
}> = ({
  x,
  y,
  size,
  opacity = 1,
  label = "reserved: 500 slots",
}) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <rect
      width={size}
      height={80}
      rx={10}
      fill="none"
      stroke={LL.arrayFixed}
      strokeWidth={2}
      strokeDasharray="8 6"
    />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect
        key={i}
        x={10 + i * ((size - 20) / 8)}
        y={20}
        width={(size - 20) / 8 - 4}
        height={40}
        rx={4}
        fill={LL.heapBlock}
        opacity={0.3}
      />
    ))}
    <text
      x={size / 2}
      y={105}
      textAnchor="middle"
      fill={LL.arrayFixed}
      fontSize={12}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {label}
    </text>
    <text
      x={size / 2}
      y={122}
      textAnchor="middle"
      fill={LL.muted}
      fontSize={11}
      fontFamily={`${FONT.body}, sans-serif`}
    >
      malloc(500 * sizeof(Node)) — wasteful!
    </text>
  </g>
);

/** Head pointer label */
export const HeadPointer: React.FC<{
  x: number;
  y: number;
  addr: string;
  opacity?: number;
}> = ({ x, y, addr, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y})`}>
    <text
      x={0}
      y={0}
      fill={LL.list}
      fontSize={14}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      head →
    </text>
    <text
      x={0}
      y={22}
      fill={LL.pointer}
      fontSize={13}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {addr}
    </text>
  </g>
);
