import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";
import { Caption, SceneChrome } from "./SceneChrome";
import {
  BlockObject,
  BlockReportObject,
  ClientObject,
  DataNodeObject,
  FileObject,
  HeartbeatObject,
  NameNodeObject,
  ReplicaBadge,
} from "./objects/HdfsObjects";

export const SoundCue: React.FC<{
  src: string;
  from: number;
  volume?: number;
  durationInFrames?: number;
}> = ({ src, from, volume = 0.5, durationInFrames = 30 }) => (
  <Sequence from={from} durationInFrames={durationInFrames} layout="none">
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const sub = interpolate(frame, [18, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [24, 50], [0, 280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "IBM Plex Sans, sans-serif",
      }}
    >
      <SoundCue src="sounds/appear.wav" from={6} />
      <SoundCue src="sounds/whoosh.wav" from={24} volume={0.35} />
      <div
        style={{
          textAlign: "center",
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
          opacity: interpolate(enter, [0, 1], [0, 1]),
        }}
      >
        <div
          style={{
            fontFamily: "IBM Plex Mono, monospace",
            fontSize: 16,
            letterSpacing: 3,
            color: COLORS.muted,
            marginBottom: 18,
          }}
        >
          DISTRIBUTED STORAGE
        </div>
        <h1
          style={{
            margin: 0,
            fontFamily: "Outfit, sans-serif",
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -2,
            color: COLORS.ink,
          }}
        >
          How HDFS Works
        </h1>
        <div
          style={{
            width: lineW,
            height: 4,
            background: COLORS.nameNode,
            margin: "28px auto 0",
            borderRadius: 2,
          }}
        />
        <p
          style={{
            marginTop: 28,
            fontSize: 24,
            color: COLORS.muted,
            opacity: sub,
            maxWidth: 720,
            lineHeight: 1.4,
          }}
        >
          Hadoop Distributed File System — store huge files across many machines,
          with replication and fault tolerance.
        </p>
      </div>
    </AbsoluteFill>
  );
};

const IconFrame: React.FC<{ children: React.ReactNode; viewBox?: string }> = ({
  children,
  viewBox = "8 6 104 96",
}) => (
  <svg width="64" height="56" viewBox={viewBox} style={{ display: "block" }}>
    {children}
  </svg>
);

const DefinitionCardAnim: React.FC<{
  title: string;
  body: string;
  accent: string;
  delay: number;
  x: number;
  y: number;
  node: React.ReactNode;
  viewBox?: string;
}> = ({ title, body, accent, delay, x, y, node, viewBox }) => {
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
        left: x,
        top: y,
        width: 280,
        opacity,
        transform: `translateY(${interpolate(t, [0, 1], [22, 0])}px) scale(${interpolate(t, [0, 1], [0.94, 1])})`,
        background: COLORS.white,
        borderRadius: 14,
        border: `1.5px solid ${COLORS.line}`,
        padding: 16,
        boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <div
          style={{
            width: 72,
            height: 64,
            borderRadius: 10,
            background: COLORS.bgSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconFrame viewBox={viewBox}>{node}</IconFrame>
        </div>
        <div
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 700,
            fontSize: 18,
            color: accent,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ fontSize: 13.5, color: COLORS.muted, lineHeight: 1.4 }}>
        {body}
      </div>
    </div>
  );
};

export const GlossaryScene: React.FC = () => {
  const cards = [
    {
      title: "Client",
      body: "Talks to HDFS to create, read, and write files. Never stores cluster metadata itself.",
      accent: COLORS.client,
      delay: 8,
      x: 56,
      y: 160,
      viewBox: "8 6 104 90",
      node: <ClientObject label="" />,
    },
    {
      title: "NameNode",
      body: "Master node. Keeps the namespace tree and block→DataNode map. Does not store file bytes.",
      accent: COLORS.nameNode,
      delay: 28,
      x: 360,
      y: 160,
      viewBox: "10 8 100 92",
      node: <NameNodeObject label="" />,
    },
    {
      title: "DataNode",
      body: "Worker node. Stores block bytes on local disks and serves read/write traffic.",
      accent: COLORS.dataNode,
      delay: 48,
      x: 664,
      y: 160,
      viewBox: "8 10 104 90",
      node: <DataNodeObject label="" index={1} />,
    },
    {
      title: "File",
      body: "What the client sees. HDFS transparently splits large files into blocks.",
      accent: COLORS.ink,
      delay: 68,
      x: 968,
      y: 160,
      viewBox: "18 4 80 100",
      node: <FileObject name="" />,
    },
    {
      title: "Block",
      body: "Fixed-size chunk of a file (often 128 MB). The unit of storage and replication.",
      accent: COLORS.blockA,
      delay: 88,
      x: 56,
      y: 400,
      viewBox: "-4 -4 80 60",
      node: <BlockObject letter="B1" color={COLORS.blockA} />,
    },
    {
      title: "Replica",
      body: "Identical copy of a block. Default replication factor is 3 across DataNodes.",
      accent: COLORS.replica,
      delay: 108,
      x: 360,
      y: 400,
      viewBox: "-8 -8 86 40",
      node: <ReplicaBadge />,
    },
    {
      title: "Heartbeat",
      body: "Periodic “alive” ping from each DataNode to the NameNode.",
      accent: COLORS.alert,
      delay: 128,
      x: 664,
      y: 400,
      viewBox: "-2 0 60 56",
      node: <HeartbeatObject />,
    },
    {
      title: "Block Report",
      body: "List of blocks a DataNode holds, sent so the NameNode can verify the map.",
      accent: COLORS.muted,
      delay: 148,
      x: 968,
      y: 400,
      viewBox: "-4 -4 108 78",
      node: <BlockReportObject label="" />,
    },
  ];

  return (
    <SceneChrome
      step="01 — OBJECTS"
      title="Every object in this animation"
      subtitle="Learn the cast first. Each icon keeps the same meaning in later scenes."
    >
      {cards.map((c) => (
        <DefinitionCardAnim key={c.title} {...c} />
      ))}
      <SoundCue src="sounds/appear.wav" from={8} />
      <SoundCue src="sounds/click.wav" from={28} volume={0.4} />
      <SoundCue src="sounds/click.wav" from={48} volume={0.4} />
      <SoundCue src="sounds/click.wav" from={68} volume={0.4} />
      <SoundCue src="sounds/block.wav" from={88} />
      <SoundCue src="sounds/replicate.wav" from={108} volume={0.4} />
      <SoundCue src="sounds/heartbeat.wav" from={128} />
      <SoundCue src="sounds/click.wav" from={148} volume={0.4} />
      <Caption
        text="Tip: Client asks NameNode for locations; DataNodes hold the actual bytes."
        delay={170}
      />
    </SceneChrome>
  );
};
