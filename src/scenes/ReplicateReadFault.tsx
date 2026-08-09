import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { Caption, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  BlockObject,
  ClientObject,
  DataNodeObject,
  NameNodeObject,
  PacketDot,
  ReplicaBadge,
} from "../components/objects/HdfsObjects";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export const ReplicateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = interpolate(frame, [30, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p2 = interpolate(frame, [90, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const p3 = interpolate(frame, [150, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ack = spring({
    frame: frame - 200,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const caption =
    frame < 90
      ? "Write pipeline: Client → DN1 (first replica)."
      : frame < 150
        ? "DN1 forwards the same block bytes to DN2."
        : frame < 200
          ? "DN2 forwards to DN3 — three copies, one pipeline."
          : "Acks flow back DN3 → DN2 → DN1 → Client. Write succeeds.";

  return (
    <SceneChrome
      step="04 — REPLICATION"
      title="Pipeline replication (factor = 3)"
      subtitle="Bytes stream through a chain of DataNodes. Each keeps a full replica."
    >
      <SoundCue src="sounds/whoosh.wav" from={30} volume={0.35} />
      <SoundCue src="sounds/replicate.wav" from={90} volume={0.45} />
      <SoundCue src="sounds/replicate.wav" from={150} volume={0.45} />
      <SoundCue src="sounds/success.wav" from={205} volume={0.5} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ClientObject x={80} y={360} />
        <DataNodeObject x={420} y={340} index={1} highlight={p1 > 0.2 && p1 < 1} />
        <DataNodeObject x={820} y={340} index={2} highlight={p2 > 0.2 && p2 < 1} />
        <DataNodeObject x={1220} y={340} index={3} highlight={p3 > 0.2} />

        {/* pipeline path */}
        <path
          d="M200 420 H460 M540 420 H860 M940 420 H1260"
          stroke={COLORS.line}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />

        {/* block traveling */}
        <BlockObject
          x={lerp(200, 480, Math.min(1, p1))}
          y={280}
          letter="B1"
          color={COLORS.blockA}
          scale={0.7}
          opacity={p1 > 0 ? 1 : 0}
        />
        {p1 >= 1 && (
          <BlockObject x={480} y={480} letter="B1" color={COLORS.blockA} scale={0.55} />
        )}
        {p2 > 0 && (
          <BlockObject
            x={lerp(540, 880, Math.min(1, p2))}
            y={280}
            letter="B1"
            color={COLORS.blockA}
            scale={0.7}
            opacity={p2 < 1 ? 1 : 0}
          />
        )}
        {p2 >= 1 && (
          <BlockObject x={880} y={480} letter="B1" color={COLORS.blockA} scale={0.55} />
        )}
        {p3 > 0 && (
          <BlockObject
            x={lerp(940, 1280, Math.min(1, p3))}
            y={280}
            letter="B1"
            color={COLORS.blockA}
            scale={0.7}
            opacity={p3 < 1 ? 1 : 0}
          />
        )}
        {p3 >= 1 && (
          <BlockObject x={1280} y={480} letter="B1" color={COLORS.blockA} scale={0.55} />
        )}

        {/* replica badges */}
        <g opacity={ack}>
          <ReplicaBadge x={470} y={560} />
          <ReplicaBadge x={870} y={560} />
          <ReplicaBadge x={1270} y={560} />
        </g>

        {/* ack dots going back */}
        {ack > 0.1 && (
          <>
            <PacketDot
              x={lerp(1300, 200, Math.min(1, ack))}
              y={440}
              color={COLORS.success}
              r={6}
            />
          </>
        )}
      </svg>
      <Caption text={caption} delay={8} />
    </SceneChrome>
  );
};

export const ReadScene: React.FC = () => {
  const frame = useCurrentFrame();

  const ask = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reply = interpolate(frame, [80, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const read1 = interpolate(frame, [150, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const read2 = interpolate(frame, [190, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const assemble = interpolate(frame, [250, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const caption =
    frame < 80
      ? "1. Client asks NameNode for block locations of the file."
      : frame < 150
        ? "2. NameNode returns which DataNodes hold each block."
        : frame < 250
          ? "3. Client reads blocks in parallel directly from DataNodes."
          : "4. Client reassembles blocks into the original file stream.";

  return (
    <SceneChrome
      step="05 — READ PATH"
      title="Reading a file"
      subtitle="Ask for locations once, then fetch blocks in parallel from DataNodes."
    >
      <SoundCue src="sounds/whoosh.wav" from={20} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={80} />
      <SoundCue src="sounds/block.wav" from={155} />
      <SoundCue src="sounds/block.wav" from={195} />
      <SoundCue src="sounds/success.wav" from={255} volume={0.45} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ClientObject x={160} y={300} highlight={assemble > 0.5} />
        <NameNodeObject x={860} y={160} />
        <DataNodeObject x={500} y={560} index={1} />
        <DataNodeObject x={900} y={560} index={2} />
        <DataNodeObject x={1300} y={560} index={3} />

        <BlockObject x={540} y={600} letter="B1" color={COLORS.blockA} scale={0.5} />
        <BlockObject x={940} y={600} letter="B2" color={COLORS.blockB} scale={0.5} />
        <BlockObject x={1340} y={600} letter="B3" color={COLORS.blockC} scale={0.5} />

        {ask > 0 && ask < 1 && (
          <PacketDot
            x={lerp(260, 920, ask)}
            y={lerp(380, 250, ask)}
            color={COLORS.client}
          />
        )}
        {reply > 0 && reply < 1 && (
          <PacketDot
            x={lerp(920, 280, reply)}
            y={lerp(250, 400, reply)}
            color={COLORS.nameNode}
          />
        )}

        {/* blocks returning to client */}
        {read1 > 0 && (
          <BlockObject
            x={lerp(540, 220, read1)}
            y={lerp(600, 280, read1)}
            letter="B1"
            color={COLORS.blockA}
            scale={0.55}
            opacity={read1 < 1 ? 1 : assemble}
          />
        )}
        {read2 > 0 && (
          <BlockObject
            x={lerp(940, 300, read2)}
            y={lerp(600, 280, read2)}
            letter="B2"
            color={COLORS.blockB}
            scale={0.55}
            opacity={read2 < 1 ? 1 : assemble}
          />
        )}
        {assemble > 0 && (
          <BlockObject
            x={lerp(1340, 380, assemble)}
            y={lerp(600, 280, assemble)}
            letter="B3"
            color={COLORS.blockC}
            scale={0.55}
          />
        )}
      </svg>
      <Caption text={caption} delay={8} />
    </SceneChrome>
  );
};

export const FaultScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fail = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, stiffness: 120 },
  });
  const detect = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reReplicate = interpolate(frame, [140, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const healed = interpolate(frame, [220, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const caption =
    frame < 90
      ? "DataNode 2 crashes — one replica of B1 is gone."
      : frame < 140
        ? "NameNode notices missing heartbeats and under-replicated blocks."
        : frame < 220
          ? "NameNode schedules a new replica: copy B1 from a healthy DataNode."
          : "Replication factor restored. The file stays available.";

  return (
    <SceneChrome
      step="06 — FAULT TOLERANCE"
      title="When a DataNode fails"
      subtitle="Missing heartbeats trigger re-replication so block copies stay at factor 3."
    >
      <SoundCue src="sounds/alert.wav" from={40} volume={0.55} />
      <SoundCue src="sounds/heartbeat.wav" from={95} />
      <SoundCue src="sounds/whoosh.wav" from={145} volume={0.35} />
      <SoundCue src="sounds/success.wav" from={225} volume={0.5} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <NameNodeObject
          x={860}
          y={150}
          highlight={detect > 0.3}
          pulse={detect > 0 ? (frame % 30) / 30 : 0}
        />
        <DataNodeObject x={360} y={520} index={1} />
        <g
          opacity={interpolate(fail, [0, 1], [1, 0.85])}
          transform={`translate(${interpolate(fail, [0, 1], [0, 4])} ${interpolate(fail, [0, 1], [0, 6])})`}
        >
          <DataNodeObject
            x={760}
            y={520}
            index={2}
            failed={fail > 0.5}
            opacity={interpolate(fail, [0.5, 1], [1, 0.55], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </g>
        <DataNodeObject x={1160} y={520} index={3} />
        {/* spare / target for new replica visual on DN3 area already has space */}
        <DataNodeObject x={1520} y={520} index={4} opacity={healed > 0.2 ? 1 : 0.25} />

        <BlockObject x={400} y={560} letter="B1" color={COLORS.blockA} scale={0.5} />
        <BlockObject
          x={800}
          y={560}
          letter="B1"
          color={COLORS.blockA}
          scale={0.5}
          opacity={interpolate(fail, [0.4, 0.8], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        <BlockObject x={1200} y={560} letter="B1" color={COLORS.blockA} scale={0.5} />

        {/* re-replication flight DN1 → DN4 */}
        {reReplicate > 0 && (
          <BlockObject
            x={lerp(400, 1560, reReplicate)}
            y={lerp(560, 560, reReplicate) - Math.sin(reReplicate * Math.PI) * 80}
            letter="B1"
            color={COLORS.blockA}
            scale={0.55}
            opacity={reReplicate < 1 ? 1 : healed}
          />
        )}
        {healed > 0.5 && (
          <BlockObject x={1560} y={560} letter="B1" color={COLORS.blockA} scale={0.5} />
        )}
      </svg>
      <Caption text={caption} delay={8} />
    </SceneChrome>
  );
};

export const SummaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const points = [
    { t: "NameNode", d: "Owns metadata only" },
    { t: "DataNodes", d: "Own the block bytes" },
    { t: "Blocks", d: "Unit of storage + replication" },
    { t: "Replication", d: "Default 3 copies for durability" },
    { t: "Heartbeats", d: "Detect failures & heal" },
  ];

  return (
    <SceneChrome step="07 — SUMMARY" title="HDFS in one screen" subtitle="">
      <SoundCue src="sounds/success.wav" from={8} volume={0.5} />
      <SoundCue src="sounds/appear.wav" from={30} />
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 120,
          right: 120,
          display: "flex",
          gap: 24,
          opacity: interpolate(enter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
        }}
      >
        {points.map((p, i) => {
          const show = interpolate(frame, [20 + i * 12, 32 + i * 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={p.t}
              style={{
                flex: 1,
                background: COLORS.white,
                border: `1.5px solid ${COLORS.line}`,
                borderRadius: 16,
                padding: "28px 22px",
                opacity: show,
                transform: `translateY(${(1 - show) * 16}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: 24,
                  marginBottom: 10,
                  color: COLORS.ink,
                }}
              >
                {p.t}
              </div>
              <div style={{ fontSize: 16, color: COLORS.muted, lineHeight: 1.4 }}>
                {p.d}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Outfit, sans-serif",
          fontSize: 32,
          fontWeight: 600,
          color: COLORS.nameNode,
          opacity: interpolate(frame, [90, 110], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Huge files. Many machines. Survives node loss.
      </div>
    </SceneChrome>
  );
};
