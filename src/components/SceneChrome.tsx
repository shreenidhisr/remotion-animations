import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../theme";

/** Soft fade + slide */
export const FadeSlide: React.FC<{
  children: React.ReactNode;
  delay?: number;
  fromY?: number;
}> = ({ children, delay = 0, fromY = 24 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });
  const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(t, [0, 1], [fromY, 0]);
  return (
    <div style={{ opacity, transform: `translateY(${y}px)` }}>{children}</div>
  );
};

/** Fades the whole scene in/out */
export const SceneFade: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  fade?: number;
}> = ({ children, durationInFrames, fade = 12 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, fade, durationInFrames - fade, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const SceneChrome: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  step?: string;
}> = ({ title, subtitle, children, step }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const header = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: `${FONT.body}, sans-serif`,
        color: COLORS.ink,
      }}
    >
      {/* subtle grid wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 10%, ${COLORS.nameNodeSoft}55, transparent 42%), radial-gradient(circle at 80% 90%, ${COLORS.blockSoft}66, transparent 40%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          opacity: interpolate(header, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(header, [0, 1], [16, 0])}px)`,
          zIndex: 2,
        }}
      >
        <div style={{ maxWidth: 1100 }}>
          {step && (
            <div
              style={{
                fontFamily: `${FONT.mono}, monospace`,
                fontSize: 14,
                color: COLORS.nameNode,
                letterSpacing: 1.2,
                marginBottom: 8,
                fontWeight: 600,
              }}
            >
              {step}
            </div>
          )}
          <h1
            style={{
              margin: 0,
              fontFamily: `${FONT.display}, sans-serif`,
              fontSize: 46,
              fontWeight: 700,
              letterSpacing: -0.6,
              lineHeight: 1.1,
            }}
          >
            {title}
          </h1>
          {subtitle ? (
            <p
              style={{
                margin: "12px 0 0",
                fontSize: 21,
                color: COLORS.muted,
                maxWidth: 960,
                lineHeight: 1.4,
              }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>{children}</div>
    </AbsoluteFill>
  );
};

export const Caption: React.FC<{
  text: string;
  delay?: number;
}> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 48,
        left: 56,
        right: 56,
        opacity,
        transform: `translateY(${interpolate(t, [0, 1], [18, 0])}px)`,
        background: COLORS.white,
        border: `1.5px solid ${COLORS.line}`,
        borderRadius: 14,
        padding: "18px 24px",
        fontSize: 21,
        lineHeight: 1.45,
        color: COLORS.ink,
        boxShadow: "0 10px 28px rgba(0,0,0,0.06)",
        zIndex: 3,
        fontFamily: `${FONT.body}, sans-serif`,
      }}
    >
      {text}
    </div>
  );
};

/** Floating info chip */
export const InfoChip: React.FC<{
  label: string;
  x: number;
  y: number;
  color?: string;
  delay?: number;
}> = ({ label, x, y, color = COLORS.nameNode, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        background: COLORS.white,
        border: `1.5px solid ${color}`,
        color,
        borderRadius: 999,
        padding: "8px 14px",
        fontSize: 14,
        fontWeight: 600,
        fontFamily: `${FONT.mono}, monospace`,
        boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
        zIndex: 3,
      }}
    >
      {label}
    </div>
  );
};
