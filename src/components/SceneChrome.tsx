import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";

/** Soft fade + slide for scene chrome */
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

/** Fades the whole scene in at the start and out near the end */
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
        fontFamily: "IBM Plex Sans, sans-serif",
        color: COLORS.ink,
      }}
    >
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
        <div>
          {step && (
            <div
              style={{
                fontFamily: "IBM Plex Mono, monospace",
                fontSize: 14,
                color: COLORS.muted,
                letterSpacing: 1,
                marginBottom: 8,
              }}
            >
              {step}
            </div>
          )}
          <h1
            style={{
              margin: 0,
              fontFamily: "Outfit, sans-serif",
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            {title}
          </h1>
          {subtitle ? (
            <p
              style={{
                margin: "10px 0 0",
                fontSize: 20,
                color: COLORS.muted,
                maxWidth: 900,
                lineHeight: 1.35,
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
        background: COLORS.white,
        border: `1.5px solid ${COLORS.line}`,
        borderRadius: 12,
        padding: "16px 22px",
        fontSize: 20,
        lineHeight: 1.4,
        color: COLORS.ink,
        boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
        zIndex: 3,
      }}
    >
      {text}
    </div>
  );
};
