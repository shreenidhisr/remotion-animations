import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SEARCH } from "../../searchTheme";

const SQUARE = 72;
const GAP = 14;

/** Iconic 3 blue + 1 brown cubes — 3Blue1Brown channel logo pattern */
const CUBES = [
  { color: SEARCH.b1bBlue1, delay: 0 },
  { color: SEARCH.b1bBlue2, delay: 6 },
  { color: SEARCH.b1bBlue3, delay: 12 },
  { color: SEARCH.b1bBrown, delay: 22 },
] as const;

export const ThreeBlueOneBrownLogo: React.FC<{
  scale?: number;
  stagger?: number;
}> = ({ scale = 1, stagger = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalW = 4 * SQUARE + 3 * GAP;

  return (
    <g transform={`translate(${-totalW / 2} ${-SQUARE / 2}) scale(${scale})`}>
      {CUBES.map((cube, i) => {
        const t = spring({
          frame: frame - cube.delay * stagger,
          fps,
          config: { damping: 14, stiffness: 160, mass: 0.7 },
        });
        const y = interpolate(t, [0, 1], [28, 0]);
        const opacity = interpolate(t, [0, 0.4], [0, 1], {
          extrapolateRight: "clamp",
        });
        const x = i * (SQUARE + GAP);

        return (
          <g
            key={i}
            opacity={opacity}
            transform={`translate(${x} ${y})`}
          >
            <rect
              width={SQUARE}
              height={SQUARE}
              rx={6}
              fill={cube.color}
              filter="url(#b1bCubeShadow)"
            />
            {/* subtle top highlight like manim cubes */}
            <rect
              width={SQUARE}
              height={SQUARE}
              rx={6}
              fill="url(#b1bCubeHighlight)"
              opacity={0.35}
            />
          </g>
        );
      })}
    </g>
  );
};

export const ThreeBlueOneBrownDefs: React.FC = () => (
  <defs>
    <filter id="b1bCubeShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.35" />
    </filter>
    <linearGradient id="b1bCubeHighlight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.45} />
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
    </linearGradient>
  </defs>
);

/** Full channel-style intro block — logo + wordmark */
export const ChannelIntroBlock: React.FC<{
  topic?: string;
  subtitle?: string;
}> = ({
  topic = "Understanding Search",
  subtitle = "How do we find one value inside a list?",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const welcome = spring({
    frame: frame - 32,
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const topicIn = spring({
    frame: frame - 48,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const subIn = clamp01(frame, 68, 98);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={400} height={100} viewBox="-200 -50 400 100">
        <ThreeBlueOneBrownDefs />
        <g transform="translate(0 0)">
          <ThreeBlueOneBrownLogo />
        </g>
      </svg>

      <div
        style={{
          marginTop: 28,
          fontFamily: `${FONT.mono}, monospace`,
          fontSize: 14,
          letterSpacing: 4,
          color: SEARCH.b1bMuted,
          opacity: interpolate(welcome, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(welcome, [0, 1], [12, 0])}px)`,
        }}
      >
        WELCOME TO THE CHANNEL
      </div>

      <h1
        style={{
          margin: "16px 0 0",
          fontFamily: `${FONT.display}, sans-serif`,
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: -1,
          textAlign: "center",
          lineHeight: 1.1,
          color: SEARCH.b1bInk,
          opacity: interpolate(topicIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(topicIn, [0, 1], [24, 0])}px)`,
        }}
      >
        {topic}
      </h1>

      {subtitle ? (
        <p
          style={{
            margin: "16px 0 0",
            fontSize: 22,
            color: SEARCH.b1bMuted,
            textAlign: "center",
            maxWidth: 640,
            lineHeight: 1.45,
            opacity: subIn,
            transform: `translateY(${interpolate(subIn, [0, 1], [14, 0])}px)`,
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};

function clamp01(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
