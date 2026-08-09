import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../theme";
import { Caption, InfoChip, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  BlockObject,
  ClientObject,
  DataNodeObject,
  FileObject,
  NameNodeObject,
  PacketDot,
  ReplicaBadge,
} from "../components/objects/HdfsObjects";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Animated metadata / routing panel */
const MapPanel: React.FC<{
  x: number;
  y: number;
  title: string;
  rows: string[];
  progress: number;
  accent?: string;
  flash?: number;
}> = ({
  x,
  y,
  title,
  rows,
  progress,
  accent = COLORS.nameNode,
  flash = 0,
}) => {
  if (progress <= 0) return null;
  return (
    <g
      opacity={progress}
      transform={`translate(${x} ${y + (1 - progress) * 16})`}
    >
      <rect
        width={280}
        height={56 + rows.length * 34}
        rx={14}
        fill={COLORS.white}
        stroke={accent}
        strokeWidth={2 + flash * 2}
        filter="url(#panelShadow)"
      />
      <rect width={280} height={40} rx={14} fill={accent} opacity={0.12} />
      <text
        x={140}
        y={28}
        textAnchor="middle"
        fill={accent}
        fontSize={15}
        fontFamily={`${FONT.mono}, monospace`}
        fontWeight={700}
      >
        {title}
      </text>
      {rows.map((row, i) => (
        <text
          key={row}
          x={24}
          y={70 + i * 34}
          fill={COLORS.ink}
          fontSize={18}
          fontFamily={`${FONT.mono}, monospace`}
          fontWeight={600}
          opacity={interpolate(progress, [0.3 + i * 0.15, 0.55 + i * 0.15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          {row}
        </text>
      ))}
    </g>
  );
};

const SvgDefs: React.FC = () => (
  <defs>
    <filter id="panelShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.08" />
    </filter>
  </defs>
);

/** Scene 1 — Architecture Setup */
export const ArchitectureSetupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nnSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const dnSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const lines = clamp01(frame, 90, 150);
  const pulse = (frame % 50) / 50;

  const nnY = lerp(-40, 200, nnSpring);
  const dnY = lerp(120, 0, dnSpring);
  const dns = [
    { x: 360, index: 1 },
    { x: 860, index: 2 },
    { x: 1360, index: 3 },
  ];

  return (
    <SceneChrome
      step="SCENE 01  ·  0:00 – 0:20"
      title="Architecture Setup"
      subtitle="One NameNode indexes the cluster. DataNodes hold the bytes. Heartbeats keep everyone honest."
    >
      <SoundCue src="sounds/whoosh.wav" from={6} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={45} />
      <SoundCue src="sounds/heartbeat.wav" from={160} />
      <SoundCue src="sounds/heartbeat.wav" from={300} />
      <SoundCue src="sounds/heartbeat.wav" from={440} />

      <InfoChip label="Authority · Index" x={820} y={170} delay={70} />
      <InfoChip
        label="Heartbeat stream"
        x={820}
        y={520}
        color={COLORS.nameNodeGlow}
        delay={180}
      />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SvgDefs />
        <NameNodeObject
          x={840}
          y={nnY}
          scale={1.55}
          opacity={nnSpring}
          highlight
          pulse={Math.sin(frame / 12) * 0.5 + 0.5}
          label="NameNode"
        />

        {dns.map((dn, i) => {
          const x2 = dn.x + 60;
          const y2 = 680 + dnY;
          const lineOpacity = lines * clamp01(frame, 95 + i * 10, 130 + i * 10);
          return (
            <g key={dn.index}>
              <line
                x1={960}
                y1={nnY + 140}
                x2={x2}
                y2={y2}
                stroke={COLORS.nameNodeGlow}
                strokeWidth={2.5}
                strokeDasharray="8 8"
                opacity={lineOpacity * 0.85}
              />
              {[0, 1, 2].map((k) => {
                const t = (pulse + i * 0.2 + k * 0.28) % 1;
                return (
                  <PacketDot
                    key={k}
                    x={lerp(960, x2, t)}
                    y={lerp(nnY + 140, y2, t)}
                    color={COLORS.nameNodeGlow}
                    r={6}
                    opacity={lineOpacity * (1 - Math.abs(t - 0.5))}
                  />
                );
              })}
              <g
                opacity={dnSpring}
                transform={`translate(0 ${interpolate(dnSpring, [0, 1], [80, 0])})`}
              >
                <DataNodeObject
                  x={dn.x}
                  y={680}
                  scale={1.45}
                  index={dn.index}
                  label={`DataNode ${dn.index}`}
                />
              </g>
            </g>
          );
        })}
      </svg>

      <Caption
        delay={170}
        text="Dashed links carry continuous heartbeats — tiny status checks from every DataNode up to the NameNode."
      />
    </SceneChrome>
  );
};

/** Scene 2 — Data Split */
export const DataSplitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fileIn = spring({
    frame: frame - 6,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const slice = clamp01(frame, 110, 170);
  const split = clamp01(frame, 175, 280);
  const labels = clamp01(frame, 250, 320);

  const fileX = lerp(-200, 780, fileIn);

  return (
    <SceneChrome
      step="SCENE 02  ·  0:20 – 0:40"
      title="The Data Split"
      subtitle="HDFS never stores one giant blob. It slices files into fixed-size blocks."
    >
      <SoundCue src="sounds/whoosh.wav" from={6} volume={0.32} />
      <SoundCue src="sounds/appear.wav" from={110} />
      <SoundCue src="sounds/block.wav" from={200} />
      <SoundCue src="sounds/block.wav" from={235} />
      <SoundCue src="sounds/block.wav" from={270} />

      <InfoChip
        label="Default block size · 128MB"
        x={720}
        y={240}
        color={COLORS.block}
        delay={160}
      />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {/* Incoming file */}
        <g opacity={1 - split * 0.9}>
          <FileObject
            x={fileX}
            y={380}
            scale={2.2}
            name="File.csv · 300MB"
            highlight
            opacity={fileIn}
          />
          {/* slice blade */}
          <line
            x1={fileX + 120}
            y1={360}
            x2={fileX + 120}
            y2={620}
            stroke={COLORS.ink}
            strokeWidth={3}
            opacity={slice}
            strokeLinecap="round"
          />
          <text
            x={fileX + 120}
            y={350}
            textAnchor="middle"
            fill={COLORS.ink}
            fontSize={16}
            fontFamily={`${FONT.mono}, monospace`}
            fontWeight={700}
            opacity={slice}
          >
            SPLIT
          </text>
        </g>

        {/* Block squares */}
        {[
          { letter: "A", size: "128MB", color: COLORS.blockA, x: 520 },
          { letter: "B", size: "128MB", color: COLORS.blockB, x: 860 },
          { letter: "C", size: "44MB", color: COLORS.blockC, x: 1200 },
        ].map((b, i) => {
          const p = clamp01(frame, 185 + i * 22, 250 + i * 22);
          const y = 420;
          return (
            <g key={b.letter} opacity={p}>
              <rect
                x={b.x}
                y={y}
                width={200}
                height={160}
                rx={16}
                fill={b.color}
                opacity={0.95}
                transform={`translate(0 ${(1 - p) * 40})`}
              />
              <text
                x={b.x + 100}
                y={y + 70}
                textAnchor="middle"
                fill={COLORS.white}
                fontSize={36}
                fontFamily={`${FONT.display}, sans-serif`}
                fontWeight={700}
                opacity={labels}
              >
                Block {b.letter}
              </text>
              <text
                x={b.x + 100}
                y={y + 110}
                textAnchor="middle"
                fill={COLORS.white}
                fontSize={20}
                fontFamily={`${FONT.mono}, monospace`}
                fontWeight={600}
                opacity={labels}
              >
                {b.size}
              </text>
            </g>
          );
        })}
      </svg>

      <Caption
        delay={280}
        text="300MB → Block A (128) + Block B (128) + Block C (44). The last block keeps the remainder."
      />
    </SceneChrome>
  );
};

/** Scene 3 — Write Process */
export const WriteProcessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const meta = clamp01(frame, 70, 130);
  const panel = clamp01(frame, 120, 180);
  const warn = clamp01(frame, 190, 240);
  const shoot = clamp01(frame, 260, 480);
  const nestle = clamp01(frame, 450, 540);

  const dns = [
    { x: 420, index: 1, letter: "A", color: COLORS.blockA },
    { x: 860, index: 2, letter: "B", color: COLORS.blockB },
    { x: 1300, index: 3, letter: "C", color: COLORS.blockC },
  ];

  return (
    <SceneChrome
      step="SCENE 03  ·  0:40 – 1:10"
      title="The Write Process"
      subtitle="Ask the NameNode for a block map — then stream data straight to DataNodes."
    >
      <SoundCue src="sounds/appear.wav" from={8} />
      <SoundCue src="sounds/whoosh.wav" from={70} volume={0.3} />
      <SoundCue src="sounds/click.wav" from={130} volume={0.4} />
      <SoundCue src="sounds/block.wav" from={280} />
      <SoundCue src="sounds/block.wav" from={340} />
      <SoundCue src="sounds/block.wav" from={400} />
      <SoundCue src="sounds/success.wav" from={560} volume={0.45} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SvgDefs />
        <ClientObject
          x={100}
          y={400}
          scale={1.5}
          opacity={enter}
          highlight
          label="Client App"
        />
        <NameNodeObject
          x={820}
          y={180}
          scale={1.35}
          opacity={enter}
          highlight
          label="NameNode"
        />

        {/* metadata arrow */}
        <path
          d="M 280 430 Q 560 280 840 260"
          fill="none"
          stroke={COLORS.nameNode}
          strokeWidth={3}
          strokeDasharray="600"
          strokeDashoffset={600 * (1 - meta)}
          opacity={0.9}
          markerEnd="url(#arrowMeta)"
        />
        <defs>
          <marker
            id="arrowMeta"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L8,3 L0,6 Z" fill={COLORS.nameNode} />
          </marker>
        </defs>
        <text
          x={500}
          y={320}
          fill={COLORS.nameNode}
          fontSize={18}
          fontFamily={`${FONT.body}, sans-serif`}
          fontWeight={600}
          opacity={meta}
        >
          1 · metadata request
        </text>

        <MapPanel
          x={1180}
          y={160}
          title="BLOCK → NODE MAP"
          rows={["A  →  DataNode 1", "B  →  DataNode 2", "C  →  DataNode 3"]}
          progress={panel}
        />

        {/* crucial callout */}
        <g opacity={warn}>
          <rect
            x={520}
            y={340}
            width={560}
            height={64}
            rx={14}
            fill={COLORS.alertSoft}
            stroke={COLORS.alert}
            strokeWidth={2}
          />
          <text
            x={800}
            y={380}
            textAnchor="middle"
            fill={COLORS.alert}
            fontSize={20}
            fontFamily={`${FONT.display}, sans-serif`}
            fontWeight={700}
          >
            Data blocks never touch the NameNode
          </text>
        </g>

        {dns.map((dn, i) => {
          const t = clamp01(frame, 270 + i * 45, 400 + i * 45);
          const active = shoot > 0.15;
          const bx = lerp(180, dn.x + 30, t);
          const by = lerp(480, 700, t);
          return (
            <g key={dn.index}>
              <DataNodeObject
                x={dn.x}
                y={680}
                scale={1.4}
                index={dn.index}
                active={active}
                opacity={enter}
              />
              {/* dashed data path bypassing NameNode */}
              <path
                d={`M 220 520 Q ${300 + i * 80} ${600 + i * 10} ${dn.x + 60} 700`}
                fill="none"
                stroke={dn.color}
                strokeWidth={2.5}
                strokeDasharray="8 6"
                opacity={t * 0.55}
              />
              {t > 0 && t < 1 && (
                <BlockObject
                  x={bx}
                  y={by}
                  letter={dn.letter}
                  color={dn.color}
                  scale={0.85}
                  label={`Blk ${dn.letter}`}
                />
              )}
              {nestle > 0 && (
                <BlockObject
                  x={dn.x + 24}
                  y={720}
                  letter={dn.letter}
                  color={dn.color}
                  scale={0.7}
                  opacity={nestle}
                  compact
                />
              )}
            </g>
          );
        })}
      </svg>

      <Caption
        delay={480}
        text="NameNode returns the map only. Orange blocks fly Client → DataNodes — the metadata path stays blue."
      />
    </SceneChrome>
  );
};

/** Scene 4 — Fault Tolerance */
export const FaultToleranceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = spring({
    frame: frame - 2,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const repA = clamp01(frame, 90, 210);
  const repB = clamp01(frame, 170, 290);
  const fail = clamp01(frame, 380, 450);
  const reroute = clamp01(frame, 480, 580);
  const flash = Math.sin(frame / 4) * 0.5 + 0.5;

  return (
    <SceneChrome
      step="SCENE 04  ·  1:10 – 1:40"
      title="Fault Tolerance via Replication"
      subtitle="Blocks are copied across nodes. When one dies, the NameNode reroutes to a replica."
    >
      <SoundCue src="sounds/replicate.wav" from={100} volume={0.45} />
      <SoundCue src="sounds/replicate.wav" from={180} volume={0.45} />
      <SoundCue src="sounds/alert.wav" from={390} volume={0.55} />
      <SoundCue src="sounds/whoosh.wav" from={490} volume={0.32} />
      <SoundCue src="sounds/success.wav" from={600} volume={0.45} />

      <AbsoluteFill
        style={{
          transform: `scale(${lerp(1.12, 1, zoom)})`,
          transformOrigin: "50% 65%",
        }}
      >
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <SvgDefs />
          <NameNodeObject x={840} y={170} scale={1.3} highlight label="NameNode" />

          <MapPanel
            x={1220}
            y={150}
            title={reroute > 0.4 ? "UPDATED MAP" : "BLOCK MAP"}
            rows={
              reroute > 0.4
                ? ["A  →  Node 2  (backup)", "B  →  Node 2", "C  →  Node 3"]
                : ["A  →  Node 1", "B  →  Node 2", "C  →  Node 3"]
            }
            progress={clamp01(frame, 20, 70)}
            accent={reroute > 0.4 ? COLORS.success : COLORS.nameNode}
            flash={reroute > 0.4 ? flash : 0}
          />

          <DataNodeObject
            x={280}
            y={580}
            scale={1.5}
            index={1}
            failed={fail > 0.5}
            active={fail <= 0.5}
            opacity={fail > 0.5 ? 0.55 : 1}
          />
          <DataNodeObject
            x={820}
            y={580}
            scale={1.5}
            index={2}
            active
            highlight={reroute > 0.4}
          />
          <DataNodeObject x={1360} y={580} scale={1.5} index={3} active />

          {/* original blocks */}
          {fail < 0.85 && (
            <BlockObject
              x={310}
              y={640}
              letter="A"
              color={COLORS.blockA}
              scale={0.75}
              opacity={1 - fail * 0.4}
            />
          )}
          <BlockObject x={850} y={640} letter="B" color={COLORS.blockB} scale={0.7} />
          <BlockObject x={1390} y={640} letter="C" color={COLORS.blockC} scale={0.7} />

          {/* replicas sliding */}
          {repA > 0 && (
            <g opacity={0.95}>
              <BlockObject
                x={lerp(310, 900, Math.min(1, repA))}
                y={700}
                letter="A"
                color={COLORS.blockBright}
                scale={0.65}
              />
              <ReplicaBadge
                x={lerp(310, 900, Math.min(1, repA)) + 40}
                y={760}
                opacity={repA}
              />
            </g>
          )}
          {repB > 0 && (
            <g opacity={0.95}>
              <BlockObject
                x={lerp(310, 1440, Math.min(1, repB))}
                y={700}
                letter="A"
                color={COLORS.blockBright}
                scale={0.65}
              />
              <ReplicaBadge
                x={lerp(310, 1440, Math.min(1, repB)) + 40}
                y={760}
                opacity={repB}
              />
            </g>
          )}

          {/* red X overlay emphasis */}
          {fail > 0 && (
            <g opacity={fail}>
              <circle
                cx={370}
                cy={660}
                r={90}
                fill="none"
                stroke={COLORS.alert}
                strokeWidth={6}
              />
              <text
                x={370}
                y={780}
                textAnchor="middle"
                fill={COLORS.alert}
                fontSize={22}
                fontFamily={`${FONT.display}, sans-serif`}
                fontWeight={700}
              >
                NODE DOWN
              </text>
            </g>
          )}

          {/* heartbeat broken vs reroute */}
          <line
            x1={960}
            y1={320}
            x2={370}
            y2={600}
            stroke={fail > 0.3 ? COLORS.alert : COLORS.nameNodeGlow}
            strokeWidth={fail > 0.3 ? 3.5 : 2.5}
            strokeDasharray={fail > 0.5 ? "4 10" : "8 8"}
            opacity={0.9}
          />
          <line
            x1={960}
            y1={320}
            x2={910}
            y2={600}
            stroke={COLORS.success}
            strokeWidth={4}
            opacity={reroute}
          />
          <text
            x={1080}
            y={460}
            fill={COLORS.success}
            fontSize={20}
            fontFamily={`${FONT.body}, sans-serif`}
            fontWeight={700}
            opacity={reroute}
          >
            reroute → backup on Node 2
          </text>
        </svg>
      </AbsoluteFill>

      <Caption
        delay={500}
        text="DN1 fails → heartbeat breaks red → NameNode highlights Block A’s replica on DataNode 2."
      />
    </SceneChrome>
  );
};

/** Scene 5 — Reading */
export const ReadDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const ping = clamp01(frame, 30, 90);
  const mapBack = clamp01(frame, 100, 170);
  const pull = clamp01(frame, 200, 380);
  const merge = clamp01(frame, 380, 500);

  const dns = [
    { x: 520, letter: "A", color: COLORS.blockA },
    { x: 900, letter: "B", color: COLORS.blockB },
    { x: 1280, letter: "C", color: COLORS.blockC },
  ];

  return (
    <SceneChrome
      step="SCENE 05  ·  1:40 – 2:00"
      title="Reading the Data"
      subtitle="Ping for locations, pull blocks in parallel, reassemble the original file."
    >
      <SoundCue src="sounds/whoosh.wav" from={25} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={110} />
      <SoundCue src="sounds/block.wav" from={220} />
      <SoundCue src="sounds/block.wav" from={260} />
      <SoundCue src="sounds/block.wav" from={300} />
      <SoundCue src="sounds/success.wav" from={440} volume={0.5} />

      <InfoChip
        label="Parallel block fetch"
        x={780}
        y={560}
        color={COLORS.block}
        delay={220}
      />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SvgDefs />
        <ClientObject
          x={120}
          y={380}
          scale={1.55}
          opacity={enter}
          highlight
          label="Client App"
        />
        <NameNodeObject
          x={840}
          y={160}
          scale={1.3}
          opacity={enter}
          highlight
          label="NameNode"
        />

        <path
          d="M 300 420 Q 560 260 860 230"
          fill="none"
          stroke={COLORS.nameNode}
          strokeWidth={3}
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - ping)}
          opacity={0.9}
        />
        <text
          x={520}
          y={300}
          fill={COLORS.nameNode}
          fontSize={18}
          fontFamily={`${FONT.body}, sans-serif`}
          fontWeight={600}
          opacity={ping}
        >
          1 · locate blocks
        </text>

        <MapPanel
          x={1240}
          y={140}
          title="ROUTING MAP"
          rows={["A  →  N2", "B  →  N2", "C  →  N3"]}
          progress={mapBack}
          flash={mapBack > 0.8 ? Math.sin(frame / 3) * 0.5 + 0.5 : 0}
        />

        {dns.map((dn, i) => {
          const t = clamp01(frame, 200 + i * 18, 350);
          const bx = lerp(dn.x + 20, 160, t);
          const by = lerp(700, 520, t);
          return (
            <g key={dn.letter}>
              <DataNodeObject
                x={dn.x}
                y={680}
                scale={1.35}
                index={i + 2}
                active
                opacity={enter}
                label={`DataNode`}
              />
              <path
                d={`M ${dn.x + 60} 700 Q ${(dn.x + 180) / 2} 580 220 500`}
                fill="none"
                stroke={dn.color}
                strokeWidth={2.5}
                strokeDasharray="8 6"
                opacity={t * 0.5}
              />
              {pull > 0 && merge < 0.85 && (
                <BlockObject
                  x={bx}
                  y={by}
                  letter={dn.letter}
                  color={dn.color}
                  scale={0.75}
                  opacity={1 - merge * 0.5}
                />
              )}
            </g>
          );
        })}

        {/* reassembled file */}
        <g opacity={merge}>
          <FileObject
            x={130}
            y={560}
            scale={1.6}
            name="File.csv · reassembled"
            highlight
          />
        </g>
      </svg>

      <Caption
        delay={400}
        text="Blocks stream back in parallel and snap into the original File.csv at the client."
      />
    </SceneChrome>
  );
};
