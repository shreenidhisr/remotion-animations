import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../theme";
import { HandText, PaperBackdrop, ScribbleLine, clamp01 } from "./HandSketch";
import { HandWithMarker, isDrawing } from "./DrawingHand";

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
  const titleProgress = clamp01(frame, 0, 28);
  const subProgress = clamp01(frame, 18, 48);
  const scribble = clamp01(frame, 22, 45);

  const titleWidth = Math.min(720, title.length * 22);
  const handX = 56 + titleProgress * titleWidth;
  const showTitleHand = isDrawing(titleProgress);
  const showScribbleHand = isDrawing(scribble) && titleProgress > 0.85;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: `${FONT.body}, cursive`,
        color: COLORS.ink,
      }}
    >
      <svg
        width={1920}
        height={1080}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        <PaperBackdrop />
        <HandText
          x={56}
          y={58}
          text={step ?? ""}
          color={COLORS.muted}
          fontSize={22}
          progress={clamp01(frame, 0, 18)}
          fontFamily={`${FONT.label}, cursive`}
        />
        <HandText
          x={56}
          y={108}
          text={title}
          color={COLORS.ink}
          fontSize={54}
          progress={titleProgress}
          fontFamily={`${FONT.display}, cursive`}
          weight={700}
        />
        <ScribbleLine
          x={56}
          y={122}
          width={Math.min(420, title.length * 18)}
          progress={scribble}
          color={COLORS.nameNode}
        />
        {subtitle ? (
          <HandText
            x={56}
            y={158}
            text={subtitle}
            color={COLORS.muted}
            fontSize={24}
            progress={subProgress}
            fontFamily={`${FONT.body}, cursive`}
          />
        ) : null}

        {showTitleHand && (
          <HandWithMarker
            x={handX}
            y={100}
            progress={titleProgress}
            markerColor={COLORS.ink}
            angle={10}
            scale={0.85}
            visible
          />
        )}
        {showScribbleHand && (
          <HandWithMarker
            x={56 + scribble * Math.min(420, title.length * 18)}
            y={124}
            progress={scribble}
            markerColor={COLORS.nameNode}
            angle={5}
            scale={0.8}
            visible
          />
        )}
      </svg>
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>{children}</div>
    </AbsoluteFill>
  );
};

export const Caption: React.FC<{
  text: string;
  delay?: number;
}> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const progress = clamp01(frame, delay, delay + 36);
  if (progress <= 0) return null;
  const handX = 72 + progress * Math.min(900, text.length * 12);
  return (
    <svg
      width={1920}
      height={1080}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 5,
        pointerEvents: "none",
      }}
    >
      <rect
        x={48}
        y={960}
        width={1824}
        height={72}
        fill={COLORS.white}
        stroke={COLORS.line}
        strokeWidth={2}
        opacity={0.92 * Math.min(1, progress * 2)}
        rx={4}
      />
      <HandText
        x={72}
        y={1006}
        text={text}
        color={COLORS.ink}
        fontSize={26}
        progress={progress}
        fontFamily={`${FONT.body}, cursive`}
      />
      {isDrawing(progress) && (
        <HandWithMarker
          x={handX}
          y={1000}
          progress={progress}
          markerColor={COLORS.ink}
          angle={8}
          scale={0.75}
          visible
        />
      )}
    </svg>
  );
};
