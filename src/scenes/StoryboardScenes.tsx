import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, FONT } from "../theme";
import { Caption, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  DrawnPath,
  HandText,
  SketchBox,
  ScribbleLine,
  TravelDot,
  clamp01,
  sketchRectPath,
  wobble,
} from "../components/HandSketch";
import {
  ActiveDrawingHand,
  pointOnLine,
  pointOnQuad,
  pointOnRectPerimeter,
} from "../components/DrawingHand";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Scene 1 — Architecture Setup */
export const ArchitectureSetupScene: React.FC = () => {
  const frame = useCurrentFrame();

  const nnDraw = clamp01(frame, 12, 70);
  const nnLabel = clamp01(frame, 40, 80);
  const dnDraw = clamp01(frame, 70, 140);
  const dnLabel = clamp01(frame, 110, 160);
  const lines = clamp01(frame, 150, 210);
  const dotsOn = frame > 200;

  const nn = { x: 720, y: 220, w: 480, h: 120 };
  const dns = [
    { x: 220, y: 700, w: 360, h: 110 },
    { x: 780, y: 700, w: 360, h: 110 },
    { x: 1340, y: 700, w: 360, h: 110 },
  ];
  const nnCx = nn.x + nn.w / 2;
  const nnBottom = nn.y + nn.h;

  return (
    <SceneChrome
      step="scene 1 · 0:00–0:20"
      title="Architecture Setup"
      subtitle="Sketch the cluster: one NameNode, three DataNodes, living heartbeats."
    >
      <SoundCue src="sounds/whoosh.wav" from={10} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={70} />
      <SoundCue src="sounds/heartbeat.wav" from={210} />
      <SoundCue src="sounds/heartbeat.wav" from={340} />
      <SoundCue src="sounds/heartbeat.wav" from={470} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SketchBox
          x={nn.x}
          y={nn.y}
          w={nn.w}
          h={nn.h}
          label="NameNode"
          stroke={COLORS.nameNode}
          fill={COLORS.nameNodeSoft}
          seed={11}
          progress={nnDraw}
          labelProgress={nnLabel}
          fontSize={40}
          strokeWidth={4}
        />

        {dns.map((dn, i) => {
          const x2 = dn.x + dn.w / 2;
          const y2 = dn.y;
          const lineProgress = clamp01(frame, 150 + i * 12, 200 + i * 12);
          const j = wobble(20 + i, 8);
          const d = `M ${nnCx + j.dx} ${nnBottom} Q ${(nnCx + x2) / 2 + j.dy} ${(nnBottom + y2) / 2} ${x2} ${y2}`;
          return (
            <g key={i}>
              <DrawnPath
                d={d}
                color={COLORS.nameNodeGlow}
                width={2.5}
                progress={lineProgress * lines}
                length={700}
                dash="10 10"
              />
              {dotsOn &&
                [0, 1].map((k) => (
                  <TravelDot
                    key={k}
                    x1={nnCx}
                    y1={nnBottom}
                    x2={x2}
                    y2={y2}
                    t={(frame + i * 14 + k * 22) / 50}
                    color={COLORS.nameNodeGlow}
                  />
                ))}
              <SketchBox
                x={dn.x}
                y={dn.y}
                w={dn.w}
                h={dn.h}
                label={`DataNode ${i + 1}`}
                stroke={COLORS.dataNode}
                fill={COLORS.dataNodeSoft}
                seed={30 + i * 7}
                progress={clamp01(frame, 70 + i * 18, 130 + i * 18) * dnDraw}
                labelProgress={clamp01(frame, 110 + i * 16, 155 + i * 16) * dnLabel}
                fontSize={32}
              />
            </g>
          );
        })}

        <HandText
          x={960}
          y={500}
          text="heartbeat…"
          color={COLORS.nameNode}
          fontSize={28}
          progress={clamp01(frame, 220, 280)}
          anchor="middle"
          fontFamily={`${FONT.label}, cursive`}
        />

        <ActiveDrawingHand
          jobs={[
            {
              progress: nnDraw,
              point: pointOnRectPerimeter(nn.x, nn.y, nn.w, nn.h, nnDraw),
              color: COLORS.nameNode,
            },
            ...dns.map((dn, i) => {
              const p = clamp01(frame, 70 + i * 18, 130 + i * 18) * dnDraw;
              return {
                progress: p,
                point: pointOnRectPerimeter(dn.x, dn.y, dn.w, dn.h, p),
                color: COLORS.dataNode,
              };
            }),
            ...dns.map((dn, i) => {
              const lineProgress = clamp01(frame, 150 + i * 12, 200 + i * 12) * lines;
              const x2 = dn.x + dn.w / 2;
              return {
                progress: lineProgress,
                point: pointOnQuad(
                  nnCx,
                  nnBottom,
                  (nnCx + x2) / 2,
                  (nnBottom + dn.y) / 2,
                  x2,
                  dn.y,
                  lineProgress,
                ),
                color: COLORS.nameNodeGlow,
                scale: 0.92,
              };
            }),
          ]}
        />
      </svg>

      <Caption
        delay={240}
        text="A real hand sketches the cluster; glowing dots keep checking who’s alive."
      />
    </SceneChrome>
  );
};

/** Scene 2 — Data Split */
export const DataSplitScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fileDraw = clamp01(frame, 10, 70);
  const fileLabel = clamp01(frame, 40, 90);
  const slice = clamp01(frame, 110, 170);
  const split = clamp01(frame, 180, 280);
  const labels = clamp01(frame, 260, 330);

  const file = { x: 560, y: 360, w: 800, h: 220 };
  const blocks = [
    { label: "Block A", size: "128MB", w: 260 },
    { label: "Block B", size: "128MB", w: 260 },
    { label: "Block C", size: "44MB", w: 180 },
  ];

  return (
    <SceneChrome
      step="scene 2 · 0:20–0:40"
      title="The Data Split"
      subtitle="One big file — sliced into blocks with a marker stroke."
    >
      <SoundCue src="sounds/whoosh.wav" from={8} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={110} />
      <SoundCue src="sounds/block.wav" from={200} />
      <SoundCue src="sounds/block.wav" from={235} />
      <SoundCue src="sounds/block.wav" from={270} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {/* whole file */}
        {split < 0.85 && (
          <g opacity={1 - split * 0.85}>
            <SketchBox
              x={file.x}
              y={file.y}
              w={file.w}
              h={file.h}
              label=""
              stroke={COLORS.block}
              fill={COLORS.blockSoft}
              seed={44}
              progress={fileDraw}
              labelProgress={0}
              strokeWidth={4}
            />
            <HandText
              x={file.x + file.w / 2}
              y={file.y + 100}
              text="File.csv"
              color={COLORS.block}
              fontSize={48}
              progress={fileLabel}
              anchor="middle"
            />
            <HandText
              x={file.x + file.w / 2}
              y={file.y + 150}
              text="300MB"
              color={COLORS.block}
              fontSize={30}
              progress={fileLabel}
              anchor="middle"
              fontFamily={`${FONT.label}, cursive`}
            />
            {/* white vertical slice */}
            <DrawnPath
              d={`M ${file.x + file.w / 2} ${file.y - 20} L ${file.x + file.w / 2 + wobble(9, 4).dx} ${file.y + file.h + 20}`}
              color={COLORS.ink}
              width={3}
              progress={slice}
              length={320}
            />
          </g>
        )}

        {/* separated blocks */}
        {split > 0.2 &&
          blocks.map((b, i) => {
            const gap = 36 + split * 40;
            const x =
              420 +
              blocks.slice(0, i).reduce((a, x) => a + x.w, 0) +
              i * gap;
            const y = 420;
            const p = clamp01(frame, 190 + i * 20, 250 + i * 20);
            return (
              <g key={b.label} opacity={p}>
                <SketchBox
                  x={x}
                  y={y}
                  w={b.w}
                  h={180}
                  label=""
                  stroke={COLORS.block}
                  fill={COLORS.blockSoft}
                  seed={50 + i * 5}
                  progress={p}
                  labelProgress={0}
                  strokeWidth={3.5}
                />
                <HandText
                  x={x + b.w / 2}
                  y={y + 80}
                  text={b.label}
                  color={COLORS.block}
                  fontSize={32}
                  progress={labels}
                  anchor="middle"
                />
                <HandText
                  x={x + b.w / 2}
                  y={y + 120}
                  text={b.size}
                  color={COLORS.block}
                  fontSize={24}
                  progress={labels}
                  anchor="middle"
                  fontFamily={`${FONT.label}, cursive`}
                />
              </g>
            );
          })}

        <ActiveDrawingHand
          jobs={[
            {
              progress: fileDraw,
              point: pointOnRectPerimeter(file.x, file.y, file.w, file.h, fileDraw),
              color: COLORS.block,
            },
            {
              progress: slice,
              point: pointOnLine(
                file.x + file.w / 2,
                file.y - 20,
                file.x + file.w / 2 + wobble(9, 4).dx,
                file.y + file.h + 20,
                slice,
              ),
              color: COLORS.ink,
              scale: 0.95,
            },
            ...blocks.map((b, i) => {
              const gap = 36 + split * 40;
              const x =
                420 +
                blocks.slice(0, i).reduce((a, x) => a + x.w, 0) +
                i * gap;
              const p = clamp01(frame, 190 + i * 20, 250 + i * 20);
              return {
                progress: p,
                point: pointOnRectPerimeter(x, 420, b.w, 180, p),
                color: COLORS.block,
              };
            }),
          ]}
        />
      </svg>

      <Caption
        delay={300}
        text="Default cut is 128MB — leftover becomes the last block."
      />
    </SceneChrome>
  );
};

/** Scene 3 — Write Process */
export const WriteProcessScene: React.FC = () => {
  const frame = useCurrentFrame();

  const clientDraw = clamp01(frame, 8, 55);
  const nnDraw = clamp01(frame, 20, 70);
  const meta = clamp01(frame, 80, 140);
  const panel = clamp01(frame, 130, 190);
  const warn = clamp01(frame, 200, 250);
  const shoot = clamp01(frame, 260, 480);
  const nestle = clamp01(frame, 450, 540);

  const client = { x: 80, y: 420, w: 260, h: 120 };
  const nn = { x: 760, y: 200, w: 380, h: 110 };
  const dns = [
    { x: 380, y: 720, w: 300, h: 130, block: "A" },
    { x: 820, y: 720, w: 300, h: 130, block: "B" },
    { x: 1260, y: 720, w: 300, h: 130, block: "C" },
  ];

  return (
    <SceneChrome
      step="scene 3 · 0:40–1:10"
      title="The Write Process"
      subtitle="Ask for the map in blue ink — ship the orange blocks straight to the disks."
    >
      <SoundCue src="sounds/appear.wav" from={10} />
      <SoundCue src="sounds/whoosh.wav" from={80} volume={0.28} />
      <SoundCue src="sounds/click.wav" from={140} volume={0.4} />
      <SoundCue src="sounds/block.wav" from={280} />
      <SoundCue src="sounds/block.wav" from={340} />
      <SoundCue src="sounds/block.wav" from={400} />
      <SoundCue src="sounds/success.wav" from={560} volume={0.45} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SketchBox
          x={client.x}
          y={client.y}
          w={client.w}
          h={client.h}
          label="Client App"
          stroke={COLORS.client}
          fill={COLORS.clientSoft}
          seed={61}
          progress={clientDraw}
          fontSize={30}
        />
        <SketchBox
          x={nn.x}
          y={nn.y}
          w={nn.w}
          h={nn.h}
          label="NameNode"
          stroke={COLORS.nameNode}
          fill={COLORS.nameNodeSoft}
          seed={62}
          progress={nnDraw}
          fontSize={34}
          strokeWidth={4}
        />

        <DrawnPath
          d={`M ${client.x + client.w} ${client.y + 30} Q 560 260 ${nn.x} ${nn.y + 70}`}
          color={COLORS.nameNode}
          width={3}
          progress={meta}
          length={900}
        />
        <HandText
          x={520}
          y={310}
          text="1. metadata…"
          color={COLORS.nameNode}
          fontSize={24}
          progress={meta}
          fontFamily={`${FONT.label}, cursive`}
        />

        {/* handwritten map panel */}
        <g opacity={panel}>
          <SketchBox
            x={1240}
            y={170}
            w={300}
            h={200}
            label=""
            stroke={COLORS.nameNode}
            fill={COLORS.white}
            seed={70}
            progress={panel}
            labelProgress={0}
          />
          <HandText
            x={1390}
            y={220}
            text="Block → Node"
            color={COLORS.nameNode}
            fontSize={26}
            progress={panel}
            anchor="middle"
          />
          <HandText
            x={1280}
            y={270}
            text="A → Node 1"
            color={COLORS.ink}
            fontSize={24}
            progress={clamp01(frame, 145, 175)}
          />
          <HandText
            x={1280}
            y={310}
            text="B → Node 2"
            color={COLORS.ink}
            fontSize={24}
            progress={clamp01(frame, 160, 190)}
          />
          <HandText
            x={1280}
            y={350}
            text="C → Node 3"
            color={COLORS.ink}
            fontSize={24}
            progress={clamp01(frame, 175, 205)}
          />
        </g>

        {/* crucial note */}
        <g opacity={warn}>
          <ScribbleLine x={520} y={500} width={560} progress={warn} color={COLORS.alert} />
          <HandText
            x={800}
            y={490}
            text="data NEVER touches NameNode!"
            color={COLORS.alert}
            fontSize={28}
            progress={warn}
            anchor="middle"
          />
        </g>

        {dns.map((dn, i) => {
          const active = shoot > 0.15;
          const t = clamp01(frame, 270 + i * 45, 390 + i * 45);
          const bx = lerp(client.x + 80, dn.x + 90, t);
          const by = lerp(client.y + 120, dn.y + 40, t);
          const path = `M ${client.x + 130} ${client.y + client.h} Q ${(client.x + dn.x) / 2} ${600 + i * 20} ${dn.x + 150} ${dn.y}`;
          return (
            <g key={dn.block}>
              <SketchBox
                x={dn.x}
                y={dn.y}
                w={dn.w}
                h={dn.h}
                label={`DataNode ${i + 1}`}
                stroke={active ? COLORS.dataNodeActive : COLORS.dataNode}
                fill={active ? COLORS.dataNodeActiveSoft : COLORS.dataNodeSoft}
                seed={80 + i}
                progress={clamp01(frame, 40 + i * 10, 100)}
                fontSize={28}
              />
              <DrawnPath
                d={path}
                color={COLORS.block}
                width={2.5}
                progress={t}
                length={1000}
                dash="8 8"
              />
              {t > 0 && t < 1 && (
                <g>
                  <path
                    d={sketchRectPath(bx, by, 110, 48, 90 + i, 4)}
                    fill={COLORS.block}
                    opacity={0.9}
                  />
                  <HandText
                    x={bx + 55}
                    y={by + 32}
                    text={`Blk ${dn.block}`}
                    color={COLORS.white}
                    fontSize={22}
                    progress={1}
                    anchor="middle"
                  />
                </g>
              )}
              {nestle > 0 && (
                <g opacity={nestle}>
                  <path
                    d={sketchRectPath(dn.x + 85, dn.y + 70, 120, 42, 95 + i, 4)}
                    fill={COLORS.block}
                    opacity={0.95}
                  />
                  <HandText
                    x={dn.x + 145}
                    y={dn.y + 98}
                    text={`Blk ${dn.block}`}
                    color={COLORS.white}
                    fontSize={22}
                    progress={1}
                    anchor="middle"
                  />
                </g>
              )}
            </g>
          );
        })}

        <ActiveDrawingHand
          jobs={[
            {
              progress: clientDraw,
              point: pointOnRectPerimeter(
                client.x,
                client.y,
                client.w,
                client.h,
                clientDraw,
              ),
              color: COLORS.client,
            },
            {
              progress: nnDraw,
              point: pointOnRectPerimeter(nn.x, nn.y, nn.w, nn.h, nnDraw),
              color: COLORS.nameNode,
            },
            {
              progress: meta,
              point: pointOnQuad(
                client.x + client.w,
                client.y + 30,
                560,
                260,
                nn.x,
                nn.y + 70,
                meta,
              ),
              color: COLORS.nameNode,
              scale: 0.9,
            },
            {
              progress: panel,
              point: pointOnRectPerimeter(1240, 170, 300, 200, panel),
              color: COLORS.nameNode,
            },
            ...dns.map((dn, i) => {
              const t = clamp01(frame, 270 + i * 45, 390 + i * 45);
              return {
                progress: t,
                point: pointOnQuad(
                  client.x + 130,
                  client.y + client.h,
                  (client.x + dn.x) / 2,
                  600 + i * 20,
                  dn.x + 150,
                  dn.y,
                  t,
                ),
                color: COLORS.block,
                scale: 0.95,
              };
            }),
          ]}
        />
      </svg>

      <Caption
        delay={500}
        text="Blue ink = metadata. Orange ink = real bytes — always Client → DataNode."
      />
    </SceneChrome>
  );
};

/** Scene 4 — Fault Tolerance */
export const FaultToleranceScene: React.FC = () => {
  const frame = useCurrentFrame();

  const base = clamp01(frame, 4, 50);
  const repA = clamp01(frame, 90, 210);
  const repB = clamp01(frame, 170, 290);
  const fail = clamp01(frame, 380, 450);
  const reroute = clamp01(frame, 480, 580);

  const dns = [
    { x: 160, y: 560, w: 340, h: 180 },
    { x: 790, y: 560, w: 340, h: 180 },
    { x: 1420, y: 560, w: 340, h: 180 },
  ];

  return (
    <SceneChrome
      step="scene 4 · 1:10–1:40"
      title="Fault Tolerance"
      subtitle="Copy the blocks… then cross out a dead node and reroute."
    >
      <SoundCue src="sounds/replicate.wav" from={100} volume={0.45} />
      <SoundCue src="sounds/replicate.wav" from={180} volume={0.45} />
      <SoundCue src="sounds/alert.wav" from={390} volume={0.55} />
      <SoundCue src="sounds/whoosh.wav" from={490} volume={0.32} />
      <SoundCue src="sounds/success.wav" from={600} volume={0.45} />

      <AbsoluteFill>
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <SketchBox
            x={770}
            y={200}
            w={380}
            h={100}
            label="NameNode"
            stroke={COLORS.nameNode}
            fill={COLORS.nameNodeSoft}
            seed={101}
            progress={base}
            fontSize={34}
            strokeWidth={4}
          />

          <g opacity={Math.max(0.2, reroute)}>
            <SketchBox
              x={1280}
              y={180}
              w={300}
              h={150}
              label=""
              stroke={reroute > 0 ? COLORS.blockBright : COLORS.nameNode}
              fill={COLORS.white}
              seed={102}
              progress={clamp01(frame, 30, 80)}
              labelProgress={0}
            />
            <HandText
              x={1430}
              y={230}
              text={reroute > 0 ? "UPDATED MAP" : "Block Map"}
              color={COLORS.nameNode}
              fontSize={24}
              progress={clamp01(frame, 40, 90)}
              anchor="middle"
            />
            <HandText
              x={1320}
              y={280}
              text={reroute > 0 ? "A → Node 2 ✓" : "A → Node 1"}
              color={reroute > 0 ? COLORS.success : COLORS.ink}
              fontSize={24}
              progress={clamp01(frame, 50, 100)}
            />
          </g>

          {dns.map((dn, i) => {
            const failed = i === 0 && fail > 0.4;
            return (
              <SketchBox
                key={i}
                x={dn.x}
                y={dn.y}
                w={dn.w}
                h={dn.h}
                label={`DataNode ${i + 1}`}
                stroke={failed ? COLORS.alert : COLORS.dataNodeActive}
                fill={failed ? COLORS.alertSoft : COLORS.dataNodeActiveSoft}
                seed={110 + i}
                progress={base}
                fontSize={30}
              />
            );
          })}

          {/* Block A original */}
          {fail < 0.85 && (
            <g opacity={1 - fail * 0.5}>
              <path
                d={sketchRectPath(230, 640, 160, 55, 120, 5)}
                fill={COLORS.block}
              />
              <HandText
                x={310}
                y={675}
                text="Block A"
                color={COLORS.white}
                fontSize={24}
                progress={1}
                anchor="middle"
              />
            </g>
          )}
          <path d={sketchRectPath(870, 640, 140, 48, 121, 4)} fill={COLORS.block} />
          <HandText x={940} y={672} text="Block B" color={COLORS.white} fontSize={22} progress={1} anchor="middle" />
          <path d={sketchRectPath(1500, 640, 140, 48, 122, 4)} fill={COLORS.block} />
          <HandText x={1570} y={672} text="Block C" color={COLORS.white} fontSize={22} progress={1} anchor="middle" />

          {/* ghost replicas sliding */}
          {repA > 0 && (
            <g opacity={repA < 1 ? 0.85 : 1}>
              <path
                d={sketchRectPath(lerp(250, 900, Math.min(1, repA)), 700, 140, 44, 130, 4)}
                fill={COLORS.blockBright}
              />
              <HandText
                x={lerp(320, 970, Math.min(1, repA))}
                y={730}
                text="A copy"
                color={COLORS.white}
                fontSize={20}
                progress={1}
                anchor="middle"
              />
            </g>
          )}
          {repB > 0 && (
            <g opacity={repB < 1 ? 0.85 : 1}>
              <path
                d={sketchRectPath(lerp(250, 1530, Math.min(1, repB)), 700, 140, 44, 131, 4)}
                fill={COLORS.blockBright}
              />
              <HandText
                x={lerp(320, 1600, Math.min(1, repB))}
                y={730}
                text="A copy"
                color={COLORS.white}
                fontSize={20}
                progress={1}
                anchor="middle"
              />
            </g>
          )}

          {/* big handwritten X */}
          {fail > 0 && (
            <g opacity={fail}>
              <DrawnPath
                d={`M 200 580 L 460 720`}
                color={COLORS.alert}
                width={10}
                progress={fail}
                length={400}
              />
              <DrawnPath
                d={`M 460 580 L 200 720`}
                color={COLORS.alert}
                width={10}
                progress={fail}
                length={400}
              />
              <HandText
                x={330}
                y={780}
                text="DOWN"
                color={COLORS.alert}
                fontSize={32}
                progress={fail}
                anchor="middle"
              />
            </g>
          )}

          {/* heartbeat breaks */}
          <DrawnPath
            d={`M 960 300 Q 620 420 330 560`}
            color={fail > 0.3 ? COLORS.alert : COLORS.nameNodeGlow}
            width={fail > 0.3 ? 3.5 : 2.5}
            progress={clamp01(frame, 40, 90)}
            length={900}
            dash={fail > 0.5 ? "4 12" : "10 8"}
          />
          <DrawnPath
            d={`M 960 300 Q 980 420 960 560`}
            color={COLORS.success}
            width={4}
            progress={reroute}
            length={500}
          />
          <HandText
            x={1080}
            y={430}
            text="reroute → backup"
            color={COLORS.success}
            fontSize={26}
            progress={reroute}
            fontFamily={`${FONT.label}, cursive`}
          />

          <ActiveDrawingHand
            jobs={[
              {
                progress: base,
                point: pointOnRectPerimeter(770, 200, 380, 100, base),
                color: COLORS.nameNode,
              },
              {
                progress: repA,
                point: {
                  x: lerp(250, 900, Math.min(1, repA)) + 70,
                  y: 722,
                  angle: 0,
                },
                color: COLORS.blockBright,
              },
              {
                progress: repB,
                point: {
                  x: lerp(250, 1530, Math.min(1, repB)) + 70,
                  y: 722,
                  angle: 0,
                },
                color: COLORS.blockBright,
              },
              {
                progress: fail,
                point: pointOnLine(200, 580, 460, 720, fail),
                color: COLORS.alert,
                scale: 1.1,
              },
              {
                progress: reroute,
                point: pointOnQuad(960, 300, 980, 420, 960, 560, reroute),
                color: COLORS.success,
              },
            ]}
          />
        </svg>
      </AbsoluteFill>

      <Caption
        delay={520}
        text="Cross out DN1 — NameNode scribbles a new route to the yellow backup copy."
      />
    </SceneChrome>
  );
};

/** Scene 5 — Reading */
export const ReadDataScene: React.FC = () => {
  const frame = useCurrentFrame();

  const base = clamp01(frame, 4, 45);
  const ping = clamp01(frame, 30, 90);
  const mapBack = clamp01(frame, 100, 170);
  const pull = clamp01(frame, 200, 380);
  const merge = clamp01(frame, 380, 500);

  const client = { x: 100, y: 400, w: 280, h: 130 };
  const nn = { x: 780, y: 190, w: 360, h: 100 };
  const dns = [
    { x: 480, y: 700, w: 280, h: 110, block: "A" },
    { x: 860, y: 700, w: 280, h: 110, block: "B" },
    { x: 1240, y: 700, w: 280, h: 110, block: "C" },
  ];

  return (
    <SceneChrome
      step="scene 5 · 1:40–2:00"
      title="Reading the Data"
      subtitle="Ping for the map, then gather the orange pieces back into File.csv."
    >
      <SoundCue src="sounds/whoosh.wav" from={25} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={110} />
      <SoundCue src="sounds/block.wav" from={220} />
      <SoundCue src="sounds/block.wav" from={260} />
      <SoundCue src="sounds/block.wav" from={300} />
      <SoundCue src="sounds/success.wav" from={440} volume={0.5} />

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <SketchBox
          x={client.x}
          y={client.y}
          w={client.w}
          h={client.h}
          label="Client App"
          stroke={COLORS.client}
          fill={COLORS.clientSoft}
          seed={140}
          progress={base}
          fontSize={30}
        />
        <SketchBox
          x={nn.x}
          y={nn.y}
          w={nn.w}
          h={nn.h}
          label="NameNode"
          stroke={COLORS.nameNode}
          fill={COLORS.nameNodeSoft}
          seed={141}
          progress={base}
          fontSize={34}
          strokeWidth={4}
        />

        <DrawnPath
          d={`M ${client.x + client.w} ${client.y + 35} Q 560 250 ${nn.x} ${nn.y + 70}`}
          color={COLORS.nameNode}
          width={3}
          progress={ping}
          length={850}
        />
        <HandText
          x={540}
          y={300}
          text="1. ping…"
          color={COLORS.nameNode}
          fontSize={24}
          progress={ping}
          fontFamily={`${FONT.label}, cursive`}
        />

        <g opacity={mapBack}>
          <SketchBox
            x={1260}
            y={160}
            w={280}
            h={150}
            label=""
            stroke={COLORS.nameNode}
            fill={COLORS.nameNodeSoft}
            seed={142}
            progress={mapBack}
            labelProgress={0}
          />
          <HandText
            x={1400}
            y={210}
            text="Routing Map"
            color={COLORS.nameNode}
            fontSize={26}
            progress={mapBack}
            anchor="middle"
          />
          <HandText
            x={1300}
            y={260}
            text="A→N2  B→N2  C→N3"
            color={COLORS.ink}
            fontSize={22}
            progress={clamp01(frame, 120, 170)}
          />
        </g>

        {dns.map((dn, i) => {
          const t = clamp01(frame, 200 + i * 18, 350);
          const bx = lerp(dn.x + 80, client.x + 80, t);
          const by = lerp(dn.y + 20, client.y + 140, t);
          return (
            <g key={dn.block}>
              <SketchBox
                x={dn.x}
                y={dn.y}
                w={dn.w}
                h={dn.h}
                label="DataNode"
                stroke={COLORS.dataNodeActive}
                fill={COLORS.dataNodeActiveSoft}
                seed={150 + i}
                progress={base}
                fontSize={28}
              />
              <DrawnPath
                d={`M ${dn.x + 140} ${dn.y} Q ${(dn.x + client.x) / 2} ${560} ${client.x + 140} ${client.y + client.h}`}
                color={COLORS.block}
                width={2.5}
                progress={t}
                length={1000}
                dash="8 7"
              />
              {pull > 0 && merge < 0.85 && (
                <g opacity={1 - merge * 0.6}>
                  <path
                    d={sketchRectPath(bx, by, 90, 42, 160 + i, 4)}
                    fill={COLORS.block}
                  />
                  <HandText
                    x={bx + 45}
                    y={by + 28}
                    text={dn.block}
                    color={COLORS.white}
                    fontSize={22}
                    progress={1}
                    anchor="middle"
                  />
                </g>
              )}
            </g>
          );
        })}

        {/* reassembled file */}
        <g opacity={merge}>
          <SketchBox
            x={client.x}
            y={client.y + 150}
            w={client.w}
            h={100}
            label=""
            stroke={COLORS.block}
            fill={COLORS.blockSoft}
            seed={170}
            progress={merge}
            labelProgress={0}
            strokeWidth={4}
          />
          <HandText
            x={client.x + client.w / 2}
            y={client.y + 210}
            text="File.csv ✓"
            color={COLORS.block}
            fontSize={34}
            progress={merge}
            anchor="middle"
          />
        </g>

        <ActiveDrawingHand
          jobs={[
            {
              progress: base,
              point: pointOnRectPerimeter(
                client.x,
                client.y,
                client.w,
                client.h,
                base,
              ),
              color: COLORS.client,
            },
            {
              progress: ping,
              point: pointOnQuad(
                client.x + client.w,
                client.y + 35,
                560,
                250,
                nn.x,
                nn.y + 70,
                ping,
              ),
              color: COLORS.nameNode,
              scale: 0.9,
            },
            ...dns.map((dn, i) => {
              const t = clamp01(frame, 200 + i * 18, 350);
              return {
                progress: t,
                point: pointOnQuad(
                  dn.x + 140,
                  dn.y,
                  (dn.x + client.x) / 2,
                  560,
                  client.x + 140,
                  client.y + client.h,
                  t,
                ),
                color: COLORS.block,
                scale: 0.95,
              };
            }),
            {
              progress: merge,
              point: pointOnRectPerimeter(
                client.x,
                client.y + 150,
                client.w,
                100,
                merge,
              ),
              color: COLORS.block,
            },
          ]}
        />
      </svg>

      <Caption
        delay={420}
        text="Blocks race home in parallel and the file is rewritten as one piece."
      />
    </SceneChrome>
  );
};
