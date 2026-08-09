import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../theme";
import { Caption, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";

function clamp(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Flat server box — NameNode / DataNode / Client */
const ServerBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  stroke: string;
  label: string;
  glow?: boolean;
  opacity?: number;
}> = ({ x, y, w, h, fill, stroke, label, glow, opacity = 1 }) => (
  <g opacity={opacity}>
    {glow && (
      <rect
        x={x - 8}
        y={y - 8}
        width={w + 16}
        height={h + 16}
        rx={14}
        fill={COLORS.nameNodeGlow}
        opacity={0.25}
      />
    )}
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={10}
      fill={fill}
      stroke={stroke}
      strokeWidth={3}
    />
    <text
      x={x + w / 2}
      y={y + h / 2 + 6}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={22}
      fontFamily={`${FONT.display}, sans-serif`}
      fontWeight={700}
    >
      {label}
    </text>
  </g>
);

const OrangeBlock: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  opacity?: number;
  color?: string;
}> = ({ x, y, w, h, label, opacity = 1, color = COLORS.block }) => (
  <g opacity={opacity}>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={color} />
    <text
      x={x + w / 2}
      y={y + h / 2 + 5}
      textAnchor="middle"
      fill={COLORS.white}
      fontSize={16}
      fontFamily={`${FONT.mono}, monospace`}
      fontWeight={700}
    >
      {label}
    </text>
  </g>
);

/** Scene 1 — Architecture Setup (0:00–0:20) */
export const ArchitectureSetupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nnEnter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const dnEnter = spring({
    frame: frame - 50,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const lines = clamp(frame, 90, 140);
  const dotsOn = frame > 140;

  const nnY = lerp(-80, 160, nnEnter);
  const dnY = lerp(1100, 720, dnEnter);

  const dnXs = [360, 860, 1360];
  const nnCx = 960;
  const nnBottom = nnY + 100;

  return (
    <SceneChrome
      step="SCENE 1  ·  0:00–0:20"
      title="Architecture Setup"
      subtitle="NameNode indexes the cluster. DataNodes store the bytes. Heartbeats keep status fresh."
    >
      <SoundCue src="sounds/whoosh.wav" from={8} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={50} />
      <SoundCue src="sounds/heartbeat.wav" from={150} />
      <SoundCue src="sounds/heartbeat.wav" from={280} />
      <SoundCue src="sounds/heartbeat.wav" from={410} />
      <SoundCue src="sounds/heartbeat.wav" from={540} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ServerBox
          x={780}
          y={nnY}
          w={360}
          h={100}
          fill={COLORS.nameNode}
          stroke={COLORS.nameNodeGlow}
          label="NameNode"
          glow
          opacity={nnEnter}
        />

        {dnXs.map((x, i) => {
          const x2 = x + 140;
          const y2 = dnY;
          return (
            <g key={i}>
              <line
                x1={nnCx}
                y1={nnBottom}
                x2={x2}
                y2={y2}
                stroke={COLORS.nameNodeGlow}
                strokeWidth={2}
                strokeDasharray="8 8"
                opacity={lines * 0.85}
              />
              {dotsOn &&
                [0, 1, 2].map((k) => {
                  const cycle = ((frame + i * 12 + k * 18) % 45) / 45;
                  const px = lerp(nnCx, x2, cycle);
                  const py = lerp(nnBottom, y2, cycle);
                  return (
                    <circle
                      key={k}
                      cx={px}
                      cy={py}
                      r={5}
                      fill={COLORS.nameNodeGlow}
                      opacity={0.9}
                    />
                  );
                })}
              <ServerBox
                x={x}
                y={dnY}
                w={280}
                h={90}
                fill={COLORS.dataNode}
                stroke={COLORS.dataNodeSoft}
                label={`DataNode ${i + 1}`}
                opacity={dnEnter}
              />
            </g>
          );
        })}
      </svg>

      <Caption
        delay={160}
        text="Dashed lines + glowing dots = continuous heartbeats (server status checks)."
      />
    </SceneChrome>
  );
};

/** Scene 2 — The Data Split (0:20–0:40) */
export const DataSplitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fileEnter = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const slice = clamp(frame, 120, 170);
  const separate = clamp(frame, 180, 260);
  const labels = clamp(frame, 250, 300);

  const fileX = lerp(-400, 560, fileEnter);
  const gap = separate * 28;

  const blockW = [200, 200, 140];
  const blockLabels = ["Block A (128MB)", "Block B (128MB)", "Block C (44MB)"];
  const baseX = 480;

  return (
    <SceneChrome
      step="SCENE 2  ·  0:20–0:40"
      title="The Data Split"
      subtitle="HDFS does not store one giant file blob — it slices files into blocks."
    >
      <SoundCue src="sounds/whoosh.wav" from={6} volume={0.35} />
      <SoundCue src="sounds/appear.wav" from={120} />
      <SoundCue src="sounds/block.wav" from={190} />
      <SoundCue src="sounds/block.wav" from={220} />
      <SoundCue src="sounds/block.wav" from={250} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {/* Incoming file before split */}
        {slice < 1 && (
          <g opacity={1 - slice * 0.3}>
            <rect
              x={fileX}
              y={380}
              width={540}
              height={200}
              rx={12}
              fill={COLORS.block}
            />
            <text
              x={fileX + 270}
              y={470}
              textAnchor="middle"
              fill={COLORS.white}
              fontSize={32}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              File.csv
            </text>
            <text
              x={fileX + 270}
              y={510}
              textAnchor="middle"
              fill={COLORS.white}
              fontSize={22}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={600}
              opacity={0.9}
            >
              300MB
            </text>
            {/* white slice line */}
            <line
              x1={fileX + 270}
              y1={370}
              x2={fileX + 270}
              y2={590}
              stroke={COLORS.white}
              strokeWidth={4}
              opacity={slice}
            />
          </g>
        )}

        {/* Split blocks */}
        {slice > 0.4 &&
          blockLabels.map((label, i) => {
            const widths = blockW;
            const x =
              baseX +
              widths.slice(0, i).reduce((a, b) => a + b, 0) +
              i * (24 + gap);
            const opacity = clamp(frame, 170 + i * 12, 200 + i * 12);
            return (
              <g key={label} opacity={opacity}>
                <rect
                  x={x}
                  y={400}
                  width={widths[i]}
                  height={160}
                  rx={10}
                  fill={COLORS.block}
                />
                <text
                  x={x + widths[i] / 2}
                  y={475}
                  textAnchor="middle"
                  fill={COLORS.white}
                  fontSize={20}
                  fontFamily={`${FONT.display}, sans-serif`}
                  fontWeight={700}
                  opacity={labels}
                >
                  {label.split(" (")[0]}
                </text>
                <text
                  x={x + widths[i] / 2}
                  y={510}
                  textAnchor="middle"
                  fill={COLORS.white}
                  fontSize={16}
                  fontFamily={`${FONT.mono}, monospace`}
                  fontWeight={600}
                  opacity={labels}
                >
                  {label.match(/\((.+)\)/)?.[1]}
                </text>
              </g>
            );
          })}
      </svg>

      <Caption
        delay={280}
        text="Default HDFS block size is 128MB — the last block holds the remainder."
      />
    </SceneChrome>
  );
};

/** Scene 3 — The Write Process (0:40–1:10) */
export const WriteProcessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clientIn = spring({
    frame: frame - 6,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const metaArrow = clamp(frame, 60, 110);
  const panel = clamp(frame, 100, 150);
  const shoot = clamp(frame, 200, 380);
  const nestle = clamp(frame, 360, 450);

  const clientX = 80;
  const clientY = 420;
  const nnX = 760;
  const nnY = 160;
  const dns = [
    { x: 420, y: 700, label: "DataNode 1", block: "A" },
    { x: 860, y: 700, label: "DataNode 2", block: "B" },
    { x: 1300, y: 700, label: "DataNode 3", block: "C" },
  ];

  return (
    <SceneChrome
      step="SCENE 3  ·  0:40–1:10"
      title="The Write Process"
      subtitle="Client asks NameNode for a block map — then writes data straight to DataNodes."
    >
      <SoundCue src="sounds/appear.wav" from={8} />
      <SoundCue src="sounds/whoosh.wav" from={60} volume={0.3} />
      <SoundCue src="sounds/click.wav" from={110} volume={0.4} />
      <SoundCue src="sounds/block.wav" from={220} />
      <SoundCue src="sounds/block.wav" from={280} />
      <SoundCue src="sounds/block.wav" from={340} />
      <SoundCue src="sounds/success.wav" from={480} volume={0.45} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ServerBox
          x={clientX}
          y={clientY}
          w={220}
          h={100}
          fill={COLORS.client}
          stroke={COLORS.clientSoft}
          label="Client App"
          opacity={clientIn}
        />

        <ServerBox
          x={nnX}
          y={nnY}
          w={320}
          h={90}
          fill={COLORS.nameNode}
          stroke={COLORS.nameNodeGlow}
          label="NameNode"
          glow
          opacity={clientIn}
        />

        {/* metadata arrow Client → NameNode */}
        <line
          x1={clientX + 220}
          y1={clientY + 20}
          x2={nnX}
          y2={nnY + 70}
          stroke={COLORS.nameNodeGlow}
          strokeWidth={3}
          opacity={metaArrow}
          markerEnd="url(#arrowBlue)"
        />
        <defs>
          <marker
            id="arrowBlue"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L8,3 L0,6 Z" fill={COLORS.nameNodeGlow} />
          </marker>
          <marker
            id="arrowOrange"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L8,3 L0,6 Z" fill={COLORS.block} />
          </marker>
        </defs>
        <text
          x={540}
          y={300}
          fill={COLORS.nameNode}
          fontSize={16}
          fontFamily={`${FONT.body}, sans-serif`}
          fontWeight={600}
          opacity={metaArrow}
        >
          1. metadata request
        </text>

        {/* Block map panel */}
        <g opacity={panel}>
          <rect
            x={1180}
            y={140}
            width={280}
            height={160}
            rx={12}
            fill={COLORS.white}
            stroke={COLORS.nameNodeGlow}
            strokeWidth={2}
          />
          <text
            x={1320}
            y={175}
            textAnchor="middle"
            fill={COLORS.nameNode}
            fontSize={16}
            fontFamily={`${FONT.mono}, monospace`}
            fontWeight={700}
          >
            Block → Node Map
          </text>
          <text
            x={1220}
            y={215}
            fill={COLORS.ink}
            fontSize={18}
            fontFamily={`${FONT.mono}, monospace`}
          >
            Block A → Node 1
          </text>
          <text
            x={1220}
            y={250}
            fill={COLORS.ink}
            fontSize={18}
            fontFamily={`${FONT.mono}, monospace`}
          >
            Block B → Node 2
          </text>
          <text
            x={1220}
            y={285}
            fill={COLORS.ink}
            fontSize={18}
            fontFamily={`${FONT.mono}, monospace`}
          >
            Block C → Node 3
          </text>
        </g>

        {/* Crucial callout */}
        <g opacity={clamp(frame, 180, 220)}>
          <rect
            x={560}
            y={340}
            width={520}
            height={56}
            rx={10}
            fill={COLORS.alertSoft}
            stroke={COLORS.alert}
            strokeWidth={2}
          />
          <text
            x={820}
            y={375}
            textAnchor="middle"
            fill={COLORS.alert}
            fontSize={18}
            fontFamily={`${FONT.display}, sans-serif`}
            fontWeight={700}
          >
            Data blocks NEVER touch the NameNode
          </text>
        </g>

        {dns.map((dn, i) => {
          const active = shoot > 0.2;
          const t = clamp(frame, 200 + i * 40, 320 + i * 40);
          const bx = lerp(clientX + 80, dn.x + 90, t);
          const by = lerp(clientY + 110, dn.y + 30, t);
          return (
            <g key={dn.label}>
              <ServerBox
                x={dn.x}
                y={dn.y}
                w={280}
                h={120}
                fill={active ? COLORS.dataNodeActive : COLORS.dataNode}
                stroke={
                  active ? COLORS.dataNodeActiveSoft : COLORS.dataNodeSoft
                }
                label={dn.label}
                opacity={clientIn}
              />
              {/* flying block Client → DN (bypasses NameNode) */}
              {t > 0 && t < 1 && (
                <OrangeBlock
                  x={bx}
                  y={by}
                  w={100}
                  h={44}
                  label={`Blk ${dn.block}`}
                />
              )}
              {/* nestled inside DN */}
              {nestle > 0 && (
                <OrangeBlock
                  x={dn.x + 90}
                  y={dn.y + 70}
                  w={100}
                  h={36}
                  label={`Blk ${dn.block}`}
                  opacity={nestle}
                />
              )}
              <line
                x1={clientX + 110}
                y1={clientY + 100}
                x2={dn.x + 140}
                y2={dn.y}
                stroke={COLORS.block}
                strokeWidth={2}
                strokeDasharray="6 6"
                opacity={t * 0.5}
              />
            </g>
          );
        })}
      </svg>

      <Caption
        delay={400}
        text="NameNode only returns the map. Orange blocks travel Client → DataNodes."
      />
    </SceneChrome>
  );
};

/** Scene 4 — Fault Tolerance via Replication (1:10–1:40) */
export const FaultToleranceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = spring({
    frame: frame - 4,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const repA = clamp(frame, 80, 200);
  const repB = clamp(frame, 160, 280);
  const fail = clamp(frame, 360, 420);
  const reroute = clamp(frame, 450, 560);

  const dns = [
    { x: 200, y: 520, label: "DataNode 1" },
    { x: 760, y: 520, label: "DataNode 2" },
    { x: 1320, y: 520, label: "DataNode 3" },
  ];

  // ghost replica positions
  const aTo2x = lerp(280, 850, repA);
  const aTo2y = lerp(580, 580, repA);
  const aTo3x = lerp(280, 1410, repB);
  const aTo3y = lerp(560, 560, repB);

  return (
    <SceneChrome
      step="SCENE 4  ·  1:10–1:40"
      title="Fault Tolerance via Replication"
      subtitle="Blocks are copied across DataNodes. When a node dies, NameNode reroutes to a replica."
    >
      <SoundCue src="sounds/replicate.wav" from={90} volume={0.45} />
      <SoundCue src="sounds/replicate.wav" from={170} volume={0.45} />
      <SoundCue src="sounds/alert.wav" from={370} volume={0.55} />
      <SoundCue src="sounds/whoosh.wav" from={460} volume={0.35} />
      <SoundCue src="sounds/success.wav" from={560} volume={0.45} />

      <AbsoluteFill
        style={{
          transform: `scale(${lerp(1.15, 1, zoom)})`,
          transformOrigin: "50% 60%",
        }}
      >
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <ServerBox
            x={800}
            y={150}
            w={320}
            h={90}
            fill={COLORS.nameNode}
            stroke={COLORS.nameNodeGlow}
            label="NameNode"
            glow
          />

          {/* updated map after failure */}
          <g opacity={Math.max(reroute, 0.15)}>
            <rect
              x={1200}
              y={130}
              width={280}
              height={130}
              rx={12}
              fill={COLORS.white}
              stroke={reroute > 0 ? COLORS.blockBright : COLORS.line}
              strokeWidth={2}
            />
            <text
              x={1340}
              y={165}
              textAnchor="middle"
              fill={COLORS.nameNode}
              fontSize={15}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              {reroute > 0 ? "UPDATED MAP" : "Block Map"}
            </text>
            <text
              x={1230}
              y={200}
              fill={reroute > 0 ? COLORS.success : COLORS.ink}
              fontSize={16}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={reroute > 0 ? 700 : 400}
            >
              A → Node {reroute > 0 ? "2 (backup)" : "1"}
            </text>
            <text
              x={1230}
              y={230}
              fill={COLORS.ink}
              fontSize={16}
              fontFamily={`${FONT.mono}, monospace`}
            >
              B → Node 2
            </text>
          </g>

          {dns.map((dn, i) => {
            const failed = i === 0 && fail > 0.5;
            return (
              <ServerBox
                key={dn.label}
                x={dn.x}
                y={dn.y}
                w={300}
                h={160}
                fill={
                  failed
                    ? COLORS.dataNode
                    : COLORS.dataNodeActive
                }
                stroke={failed ? COLORS.alert : COLORS.dataNodeActiveSoft}
                label={dn.label}
                opacity={failed ? 0.55 : 1}
              />
            );
          })}

          {/* original Block A in DN1 */}
          {fail < 0.8 && (
            <OrangeBlock x={275} y={590} w={150} h={50} label="Block A" />
          )}
          <OrangeBlock x={835} y={590} w={120} h={40} label="Block B" />
          <OrangeBlock x={1395} y={590} w={120} h={40} label="Block C" />

          {/* ghost replicas traveling */}
          {repA > 0 && repA < 1 && (
            <OrangeBlock
              x={aTo2x}
              y={aTo2y}
              w={130}
              h={44}
              label="A copy"
              color={COLORS.blockBright}
              opacity={0.85}
            />
          )}
          {repB > 0 && repB < 1 && (
            <OrangeBlock
              x={aTo3x}
              y={aTo3y}
              w={130}
              h={44}
              label="A copy"
              color={COLORS.blockBright}
              opacity={0.85}
            />
          )}

          {/* settled replicas */}
          {repA >= 1 && (
            <OrangeBlock
              x={900}
              y={640}
              w={120}
              h={36}
              label="A copy"
              color={COLORS.blockBright}
            />
          )}
          {repB >= 1 && (
            <OrangeBlock
              x={1460}
              y={640}
              w={120}
              h={36}
              label="A copy"
              color={COLORS.blockBright}
            />
          )}

          {/* red X over DN1 */}
          {fail > 0 && (
            <g opacity={fail}>
              <line
                x1={240}
                y1={540}
                x2={460}
                y2={660}
                stroke={COLORS.alert}
                strokeWidth={10}
                strokeLinecap="round"
              />
              <line
                x1={460}
                y1={540}
                x2={240}
                y2={660}
                stroke={COLORS.alert}
                strokeWidth={10}
                strokeLinecap="round"
              />
            </g>
          )}

          {/* heartbeat: green then red break to DN1 */}
          <line
            x1={960}
            y1={240}
            x2={350}
            y2={520}
            stroke={fail > 0.3 ? COLORS.alert : COLORS.nameNodeGlow}
            strokeWidth={fail > 0.3 ? 3 : 2}
            strokeDasharray={fail > 0.5 ? "4 10" : "8 8"}
            opacity={0.9}
          />
          {/* reroute highlight to DN2 */}
          <line
            x1={960}
            y1={240}
            x2={910}
            y2={520}
            stroke={COLORS.success}
            strokeWidth={4}
            opacity={reroute}
          />
          <text
            x={1040}
            y={400}
            fill={COLORS.success}
            fontSize={18}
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
        text="DN1 fails → heartbeat breaks red → NameNode highlights Block A backup on DN2."
      />
    </SceneChrome>
  );
};

/** Scene 5 — Reading the Data (1:40–2:00) */
export const ReadDataScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ping = clamp(frame, 20, 70);
  const mapBack = clamp(frame, 80, 140);
  const pull = clamp(frame, 180, 360);
  const merge = clamp(frame, 360, 480);

  const client = { x: 120, y: 400 };
  const nn = { x: 800, y: 140 };
  const dns = [
    { x: 520, y: 680, block: "A" },
    { x: 900, y: 680, block: "B" },
    { x: 1280, y: 680, block: "C" },
  ];

  return (
    <SceneChrome
      step="SCENE 5  ·  1:40–2:00"
      title="Reading the Data"
      subtitle="Client asks for the routing map, then pulls blocks in parallel and reassembles the file."
    >
      <SoundCue src="sounds/whoosh.wav" from={20} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={90} />
      <SoundCue src="sounds/block.wav" from={200} />
      <SoundCue src="sounds/block.wav" from={240} />
      <SoundCue src="sounds/block.wav" from={280} />
      <SoundCue src="sounds/success.wav" from={420} volume={0.5} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <ServerBox
          x={client.x}
          y={client.y}
          w={240}
          h={110}
          fill={COLORS.client}
          stroke={COLORS.clientSoft}
          label="Client App"
        />
        <ServerBox
          x={nn.x}
          y={nn.y}
          w={320}
          h={90}
          fill={COLORS.nameNode}
          stroke={COLORS.nameNodeGlow}
          label="NameNode"
          glow
        />

        {/* ping */}
        <line
          x1={client.x + 240}
          y1={client.y + 30}
          x2={nn.x}
          y2={nn.y + 70}
          stroke={COLORS.nameNodeGlow}
          strokeWidth={3}
          opacity={ping}
        />
        <text
          x={560}
          y={280}
          fill={COLORS.nameNode}
          fontSize={16}
          fontFamily={`${FONT.body}, sans-serif`}
          fontWeight={600}
          opacity={ping}
        >
          1. ping for locations
        </text>

        {/* map panel flash + return */}
        <g opacity={mapBack}>
          <rect
            x={1220}
            y={120}
            width={260}
            height={130}
            rx={12}
            fill={COLORS.nameNodeSoft}
            stroke={COLORS.nameNodeGlow}
            strokeWidth={2 + mapBack}
          />
          <text
            x={1350}
            y={155}
            textAnchor="middle"
            fill={COLORS.nameNode}
            fontSize={15}
            fontFamily={`${FONT.mono}, monospace`}
            fontWeight={700}
          >
            Routing Map
          </text>
          <text
            x={1250}
            y={190}
            fill={COLORS.ink}
            fontSize={16}
            fontFamily={`${FONT.mono}, monospace`}
          >
            A → N2 · B → N2
          </text>
          <text
            x={1250}
            y={220}
            fill={COLORS.ink}
            fontSize={16}
            fontFamily={`${FONT.mono}, monospace`}
          >
            C → N3
          </text>
        </g>
        <line
          x1={nn.x}
          y1={nn.y + 80}
          x2={client.x + 240}
          y2={client.y + 50}
          stroke={COLORS.nameNodeGlow}
          strokeWidth={2}
          strokeDasharray="6 4"
          opacity={mapBack * 0.8}
        />

        {dns.map((dn, i) => {
          const t = clamp(frame, 180 + i * 15, 340);
          const bx = lerp(dn.x + 80, client.x + 70, t);
          const by = lerp(dn.y + 20, client.y + 120, t);
          return (
            <g key={dn.block}>
              <ServerBox
                x={dn.x}
                y={dn.y}
                w={260}
                h={100}
                fill={COLORS.dataNodeActive}
                stroke={COLORS.dataNodeActiveSoft}
                label={`DataNode`}
              />
              {pull > 0 && merge < 0.9 && (
                <OrangeBlock
                  x={bx}
                  y={by}
                  w={90}
                  h={40}
                  label={dn.block}
                  opacity={1 - merge * 0.5}
                />
              )}
              <line
                x1={dn.x + 130}
                y1={dn.y}
                x2={client.x + 120}
                y2={client.y + 110}
                stroke={COLORS.block}
                strokeWidth={2}
                strokeDasharray="8 6"
                opacity={t * 0.45}
              />
            </g>
          );
        })}

        {/* reassembled file */}
        <g opacity={merge}>
          <rect
            x={client.x}
            y={client.y + 130}
            width={240}
            height={90}
            rx={10}
            fill={COLORS.block}
          />
          <text
            x={client.x + 120}
            y={client.y + 175}
            textAnchor="middle"
            fill={COLORS.white}
            fontSize={22}
            fontFamily={`${FONT.display}, sans-serif`}
            fontWeight={700}
          >
            File.csv
          </text>
          <text
            x={client.x + 120}
            y={client.y + 200}
            textAnchor="middle"
            fill={COLORS.white}
            fontSize={14}
            fontFamily={`${FONT.mono}, monospace`}
          >
            reassembled
          </text>
        </g>
      </svg>

      <Caption
        delay={400}
        text="Blocks shoot out in parallel and merge back into the original File.csv at the Client."
      />
    </SceneChrome>
  );
};
