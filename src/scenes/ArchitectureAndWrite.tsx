import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";
import { Caption, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  BlockObject,
  ClientObject,
  DataNodeObject,
  HeartbeatObject,
  NameNodeObject,
  PacketDot,
} from "../components/objects/HdfsObjects";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export const ArchitectureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const beat = (frame % 45) / 45;
  const beatOpacity = interpolate(beat, [0, 0.2, 0.5, 1], [0, 1, 0.4, 0]);

  return (
    <SceneChrome
      step="02 — CLUSTER"
      title="HDFS cluster at a glance"
      subtitle="One NameNode coordinates many DataNodes. Clients talk to both."
    >
      <SoundCue src="sounds/whoosh.wav" from={4} volume={0.3} />
      <SoundCue src="sounds/heartbeat.wav" from={40} />
      <SoundCue src="sounds/heartbeat.wav" from={85} />
      <SoundCue src="sounds/heartbeat.wav" from={130} />
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        <g
          opacity={interpolate(enter, [0, 1], [0, 1])}
          transform={`translate(0 ${interpolate(enter, [0, 1], [30, 0])})`}
        >
          {/* connection lines */}
          <line
            x1={280}
            y1={360}
            x2={900}
            y2={280}
            stroke={COLORS.line}
            strokeWidth={2}
          />
          <line
            x1={280}
            y1={400}
            x2={560}
            y2={620}
            stroke={COLORS.line}
            strokeWidth={2}
          />
          <line
            x1={280}
            y1={400}
            x2={900}
            y2={620}
            stroke={COLORS.line}
            strokeWidth={2}
          />
          <line
            x1={280}
            y1={400}
            x2={1240}
            y2={620}
            stroke={COLORS.line}
            strokeWidth={2}
          />
          <line
            x1={960}
            y1={340}
            x2={620}
            y2={600}
            stroke={COLORS.nameNode}
            strokeWidth={1.5}
            strokeDasharray="6 6"
            opacity={0.5}
          />
          <line
            x1={960}
            y1={340}
            x2={960}
            y2={600}
            stroke={COLORS.nameNode}
            strokeWidth={1.5}
            strokeDasharray="6 6"
            opacity={0.5}
          />
          <line
            x1={960}
            y1={340}
            x2={1300}
            y2={600}
            stroke={COLORS.nameNode}
            strokeWidth={1.5}
            strokeDasharray="6 6"
            opacity={0.5}
          />

          <ClientObject x={200} y={300} highlight />
          <NameNodeObject x={880} y={180} highlight pulse={beat} />
          <DataNodeObject x={500} y={560} index={1} />
          <DataNodeObject x={840} y={560} index={2} />
          <DataNodeObject x={1180} y={560} index={3} />

          {/* heartbeats floating up */}
          <g opacity={beatOpacity}>
            <HeartbeatObject x={640} y={480 - beat * 80} scale={0.55} />
            <HeartbeatObject x={980} y={500 - beat * 90} scale={0.55} />
            <HeartbeatObject x={1320} y={490 - beat * 85} scale={0.55} />
          </g>

          {/* mini blocks on datanodes */}
          <BlockObject x={540} y={600} scale={0.45} letter="B1" color={COLORS.blockA} compact />
          <BlockObject x={880} y={600} scale={0.45} letter="B2" color={COLORS.blockB} compact />
          <BlockObject x={1220} y={600} scale={0.45} letter="B1" color={COLORS.blockA} compact />
        </g>
      </svg>
      <Caption
        text="NameNode = metadata brain. DataNodes = disk workers. Heartbeats keep the map fresh."
        delay={50}
      />
    </SceneChrome>
  );
};

export const WriteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // phases
  const phase1 = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }); // client → namenode
  const phase2 = interpolate(frame, [80, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }); // namenode → client reply
  const split = spring({
    frame: frame - 140,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const toDN1 = interpolate(frame, [200, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toDN2 = interpolate(frame, [250, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toDN3 = interpolate(frame, [300, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const packet1 = {
    x: lerp(260, 940, phase1),
    y: lerp(380, 260, phase1),
  };
  const packet2 = {
    x: lerp(940, 280, phase2),
    y: lerp(280, 400, phase2),
  };

  const caption =
    frame < 80
      ? "1. Client asks NameNode: “Create file & allocate blocks.”"
      : frame < 140
        ? "2. NameNode returns DataNode targets for each block."
        : frame < 200
          ? "3. File is split into blocks B1, B2, B3."
          : "4. Client writes each block directly to DataNodes (not via NameNode).";

  return (
    <SceneChrome
      step="03 — WRITE PATH"
      title="Writing a file"
      subtitle="Metadata goes to the NameNode. Bytes go straight to DataNodes."
    >
      <SoundCue src="sounds/whoosh.wav" from={20} volume={0.35} />
      <SoundCue src="sounds/appear.wav" from={80} />
      <SoundCue src="sounds/block.wav" from={145} />
      <SoundCue src="sounds/block.wav" from={200} />
      <SoundCue src="sounds/block.wav" from={250} />
      <SoundCue src="sounds/block.wav" from={300} />
      <SoundCue src="sounds/success.wav" from={360} volume={0.45} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ClientObject x={180} y={300} />
        <NameNodeObject x={880} y={180} />
        <DataNodeObject x={420} y={560} index={1} />
        <DataNodeObject x={820} y={560} index={2} />
        <DataNodeObject x={1220} y={560} index={3} />

        {/* request path */}
        <line
          x1={280}
          y1={360}
          x2={900}
          y2={260}
          stroke={COLORS.client}
          strokeWidth={2}
          opacity={0.25}
        />
        {phase1 > 0 && phase1 < 1 && (
          <PacketDot x={packet1.x} y={packet1.y} color={COLORS.client} />
        )}
        {phase2 > 0 && phase2 < 1 && (
          <PacketDot x={packet2.x} y={packet2.y} color={COLORS.nameNode} />
        )}

        {/* file splitting */}
        <g
          opacity={interpolate(frame, [140, 155], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <BlockObject
            x={lerp(200, 200, 1)}
            y={lerp(200, 200, 1)}
            letter="B1"
            color={COLORS.blockA}
            scale={0.7 * (0.6 + 0.4 * split)}
            opacity={split}
          />
          <BlockObject
            x={200 + 90 * split}
            y={200}
            letter="B2"
            color={COLORS.blockB}
            scale={0.7}
            opacity={split}
          />
          <BlockObject
            x={200 + 180 * split}
            y={200}
            letter="B3"
            color={COLORS.blockC}
            scale={0.7}
            opacity={split}
          />
        </g>

        {/* blocks flying to DNs */}
        <BlockObject
          x={lerp(220, 460, toDN1)}
          y={lerp(220, 600, toDN1)}
          letter="B1"
          color={COLORS.blockA}
          scale={0.55}
          opacity={toDN1 > 0 ? 1 : 0}
        />
        <BlockObject
          x={lerp(310, 860, toDN2)}
          y={lerp(220, 600, toDN2)}
          letter="B2"
          color={COLORS.blockB}
          scale={0.55}
          opacity={toDN2 > 0 ? 1 : 0}
        />
        <BlockObject
          x={lerp(400, 1260, toDN3)}
          y={lerp(220, 600, toDN3)}
          letter="B3"
          color={COLORS.blockC}
          scale={0.55}
          opacity={toDN3 > 0 ? 1 : 0}
        />
      </svg>
      <Caption text={caption} delay={10} />
    </SceneChrome>
  );
};
