import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CYCLE, FONT } from "../cycleTheme";
import { Caption, FadeSlide, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  ColorSwatch,
  GraphDefs,
  GraphEdge,
  GraphNode,
  type NodePaint,
} from "../components/objects/GraphObjects";

function clamp01(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Scene 1 — What is a cycle? */
export const IntuitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const left = spring({
    frame: frame - 12,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const right = spring({
    frame: frame - 40,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const edgesL = clamp01(frame, 50, 100);
  const edgesR = clamp01(frame, 80, 130);
  const back = clamp01(frame, 140, 190);
  const pulse = (Math.sin(frame / 8) + 1) / 2;

  return (
    <SceneChrome
      step="SCENE 01  ·  INTUITION"
      title="What is a cycle?"
      subtitle="Follow the arrows. If you can walk out and land back where you started — that's a loop."
    >
      <SoundCue src="sounds/whoosh.wav" from={8} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={50} />
      <SoundCue src="sounds/appear.wav" from={140} volume={0.45} />

      <AbsoluteFill style={{ top: 150 }}>
        <svg width={1920} height={780} viewBox="0 0 1920 780">
          <GraphDefs />

          {/* HAS CYCLE */}
          <g
            opacity={left}
            transform={`translate(0 ${interpolate(left, [0, 1], [30, 0])})`}
          >
            <text
              x={420}
              y={70}
              textAnchor="middle"
              fill={CYCLE.alert}
              fontSize={22}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              HAS A CYCLE
            </text>
            <GraphNode x={300} y={220} label="A" paint="white" />
            <GraphNode x={540} y={220} label="B" paint="white" />
            <GraphNode x={420} y={400} label="C" paint="white" />
            <GraphEdge
              x1={300}
              y1={220}
              x2={540}
              y2={220}
              progress={edgesL}
            />
            <GraphEdge
              x1={540}
              y1={220}
              x2={420}
              y2={400}
              progress={edgesL}
            />
            <GraphEdge
              x1={420}
              y1={400}
              x2={300}
              y2={220}
              color={CYCLE.backEdge}
              width={4}
              progress={back}
              label="back home"
              bend={-20}
            />
            {back > 0.7 ? (
              <GraphNode
                x={300}
                y={220}
                label="A"
                paint="alert"
                pulse={pulse}
              />
            ) : null}
          </g>

          {/* NO CYCLE */}
          <g
            opacity={right}
            transform={`translate(0 ${interpolate(right, [0, 1], [30, 0])})`}
          >
            <text
              x={1280}
              y={70}
              textAnchor="middle"
              fill={CYCLE.blackNode}
              fontSize={22}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              NO CYCLE
            </text>
            <GraphNode x={1280} y={180} label="A" paint="black" />
            <GraphNode x={1120} y={340} label="B" paint="black" />
            <GraphNode x={1440} y={340} label="C" paint="black" />
            <GraphNode x={1120} y={500} label="D" paint="black" />
            <GraphEdge
              x1={1280}
              y1={180}
              x2={1120}
              y2={340}
              color={CYCLE.blackNode}
              progress={edgesR}
            />
            <GraphEdge
              x1={1280}
              y1={180}
              x2={1440}
              y2={340}
              color={CYCLE.blackNode}
              progress={edgesR}
            />
            <GraphEdge
              x1={1120}
              y1={340}
              x2={1120}
              y2={500}
              color={CYCLE.blackNode}
              progress={edgesR}
            />
          </g>
        </svg>
      </AbsoluteFill>

      <Caption
        delay={200}
        text="A cycle is a closed walk on directed edges. Trees and DAGs never loop back — cyclic graphs do."
      />
    </SceneChrome>
  );
};

/** Scene 2 — Three colors */
export const ThreeColorsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const w = clamp01(frame, 10, 40);
  const g = clamp01(frame, 70, 110);
  const b = clamp01(frame, 140, 180);
  const key = clamp01(frame, 220, 280);
  const demo = clamp01(frame, 300, 360);

  // Mini path A→B→C with A gray when C looks back
  const pathStep =
    frame < 380 ? 0 : frame < 440 ? 1 : frame < 500 ? 2 : frame < 560 ? 3 : 4;

  const paints: NodePaint[] = ["white", "white", "white"];
  if (pathStep >= 1) paints[0] = "gray";
  if (pathStep >= 2) paints[1] = "gray";
  if (pathStep >= 3) paints[2] = "gray";
  if (pathStep >= 4) paints[0] = "alert";

  return (
    <SceneChrome
      step="SCENE 02  ·  THE TRICK"
      title="Paint as you walk"
      subtitle="DFS needs one extra idea: mark nodes that are still on your current path."
    >
      <SoundCue src="sounds/appear.wav" from={20} />
      <SoundCue src="sounds/appear.wav" from={80} />
      <SoundCue src="sounds/appear.wav" from={150} />
      <SoundCue src="sounds/whoosh.wav" from={300} volume={0.28} />

      <AbsoluteFill style={{ top: 160 }}>
        <svg width={1920} height={760} viewBox="0 0 1920 760">
          <GraphDefs />
          <ColorSwatch
            paint="white"
            title="WHITE — not visited"
            detail="We have never stood on this node"
            x={80}
            y={40}
            opacity={w}
          />
          <ColorSwatch
            paint="gray"
            title="GRAY — on the path"
            detail="Exploring… ancestors still in the stack"
            x={80}
            y={150}
            opacity={g}
          />
          <ColorSwatch
            paint="black"
            title="BLACK — finished"
            detail="All neighbors checked. Safe to ignore."
            x={80}
            y={260}
            opacity={b}
          />

          {/* Key insight card */}
          <g opacity={key} transform={`translate(560 ${40 + (1 - key) * 20})`}>
            <rect
              width={480}
              height={200}
              rx={18}
              fill={CYCLE.highlight}
              opacity={0.2}
            />
            <rect
              width={480}
              height={200}
              rx={18}
              fill={CYCLE.white}
              stroke={CYCLE.highlight}
              strokeWidth={2.5}
            />
            <text
              x={32}
              y={48}
              fill={CYCLE.ink}
              fontSize={22}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Key insight
            </text>
            <text
              x={32}
              y={90}
              fill={CYCLE.ink}
              fontSize={18}
              fontFamily={`${FONT.body}, sans-serif`}
            >
              Edge to a GRAY node = back edge
            </text>
            <text
              x={32}
              y={124}
              fill={CYCLE.alert}
              fontSize={20}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              → that closes a cycle
            </text>
            <text
              x={32}
              y={168}
              fill={CYCLE.muted}
              fontSize={16}
              fontFamily={`${FONT.body}, sans-serif`}
            >
              Edge to BLACK is fine — already done.
            </text>
          </g>

          {/* Mini demo */}
          <g opacity={demo} transform={`translate(1120 ${60 + (1 - demo) * 16})`}>
            <text
              x={180}
              y={0}
              textAnchor="middle"
              fill={CYCLE.muted}
              fontSize={16}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={600}
            >
              TINY WALK
            </text>
            <GraphNode x={80} y={160} label="A" paint={paints[0]} />
            <GraphNode x={280} y={160} label="B" paint={paints[1]} />
            <GraphNode x={280} y={360} label="C" paint={paints[2]} />
            <GraphEdge
              x1={80}
              y1={160}
              x2={280}
              y2={160}
              color={pathStep >= 2 ? CYCLE.grayNode : CYCLE.edge}
              progress={pathStep >= 1 ? 1 : 0}
            />
            <GraphEdge
              x1={280}
              y1={160}
              x2={280}
              y2={360}
              color={pathStep >= 3 ? CYCLE.grayNode : CYCLE.edge}
              progress={pathStep >= 2 ? 1 : 0}
            />
            <GraphEdge
              x1={280}
              y1={360}
              x2={80}
              y2={160}
              color={CYCLE.backEdge}
              width={4}
              progress={pathStep >= 4 ? 1 : 0}
              bend={40}
              label={pathStep >= 4 ? "GRAY!" : undefined}
            />
          </g>
        </svg>
      </AbsoluteFill>

      <Caption
        delay={100}
        text={
          pathStep < 4
            ? "Gray means: I am still standing in this chain of recursive calls."
            : "C points at gray A — A is an ancestor. Loop found."
        }
      />
    </SceneChrome>
  );
};

type CodeLine = {
  text: string;
  kind?: "code" | "comment" | "blank";
};

const CODE_LINES: CodeLine[] = [
  { text: "def has_cycle(graph):", kind: "code" },
  { text: "    # WHITE=0  GRAY=1  BLACK=2", kind: "comment" },
  { text: "    color = {u: 0 for u in graph}", kind: "code" },
  { text: "", kind: "blank" },
  { text: "    def dfs(u):", kind: "code" },
  { text: "        color[u] = 1            # enter → GRAY", kind: "code" },
  { text: "        for v in graph[u]:", kind: "code" },
  { text: "            if color[v] == 1:", kind: "code" },
  { text: "                return True   # back edge!", kind: "code" },
  { text: "            if color[v] == 0 and dfs(v):", kind: "code" },
  { text: "                return True", kind: "code" },
  { text: "        color[u] = 2            # leave → BLACK", kind: "code" },
  { text: "        return False", kind: "code" },
  { text: "", kind: "blank" },
  { text: "    for u in graph:", kind: "code" },
  { text: "        if color[u] == 0 and dfs(u):", kind: "code" },
  { text: "            return True", kind: "code" },
  { text: "    return False", kind: "code" },
];

/** Beat: which lines to highlight + narration */
const CODE_BEATS: { until: number; lines: number[]; note: string }[] = [
  {
    until: 80,
    lines: [],
    note: "Read the function like a story — top to bottom.",
  },
  {
    until: 200,
    lines: [2],
    note: "① Everyone starts WHITE (unvisited).",
  },
  {
    until: 340,
    lines: [4, 5],
    note: "② Enter a node → paint GRAY. “I am standing here.”",
  },
  {
    until: 500,
    lines: [6, 7, 8],
    note: "③ Neighbor already GRAY? That edge closes a cycle.",
  },
  {
    until: 640,
    lines: [9, 10],
    note: "White neighbor? Recurse deeper. Black? Skip — already safe.",
  },
  {
    until: 780,
    lines: [11, 12],
    note: "④ Done with neighbors → paint BLACK and backtrack.",
  },
  {
    until: 1050,
    lines: [14, 15, 16, 17],
    note: "⑤ Kick off DFS from every unvisited node (disconnected graphs).",
  },
];

/** Scene 3 — Code walkthrough */
export const CodeWalkthroughScene: React.FC = () => {
  const frame = useCurrentFrame();
  const beat =
    CODE_BEATS.find((b) => frame < b.until) ?? CODE_BEATS[CODE_BEATS.length - 1];
  const panelIn = clamp01(frame, 0, 24);

  return (
    <SceneChrome
      step="SCENE 03  ·  CODE"
      title="Walk the code"
      subtitle="Same idea, now in Python. Highlighted lines are the beat we are on."
    >
      <SoundCue src="sounds/appear.wav" from={12} />
      <SoundCue src="sounds/whoosh.wav" from={200} volume={0.25} />
      <SoundCue src="sounds/appear.wav" from={500} />
      <SoundCue src="sounds/appear.wav" from={780} />

      <AbsoluteFill
        style={{
          top: 150,
          padding: "0 56px",
          display: "flex",
          gap: 28,
          opacity: panelIn,
          alignItems: "flex-start",
        }}
      >
        {/* Code panel */}
        <div
          style={{
            flex: 1.2,
            background: CYCLE.codeBg,
            borderRadius: 18,
            padding: "18px 20px 18px 12px",
            boxShadow: "0 18px 40px rgba(15,23,42,0.25)",
            fontFamily: `${FONT.mono}, monospace`,
          }}
        >
          {CODE_LINES.map((line, i) => {
            const active = beat.lines.includes(i);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  minHeight: 28,
                  padding: "1px 10px",
                  borderRadius: 7,
                  background: active ? "rgba(56,189,248,0.18)" : "transparent",
                  borderLeft: active
                    ? `3px solid ${CYCLE.codeAccent}`
                    : "3px solid transparent",
                }}
              >
                <span
                  style={{
                    width: 32,
                    color: "#64748B",
                    fontSize: 12,
                    flexShrink: 0,
                  }}
                >
                  {line.kind === "blank" ? "" : i + 1}
                </span>
                <span
                  style={{
                    color:
                      line.kind === "comment"
                        ? CYCLE.codeComment
                        : active
                          ? CYCLE.highlight
                          : CYCLE.codeInk,
                    fontSize: 16,
                    fontWeight: active ? 700 : 600,
                    whiteSpace: "pre",
                  }}
                >
                  {line.text || " "}
                </span>
              </div>
            );
          })}
        </div>

        {/* Annotation */}
        <div style={{ flex: 0.8, paddingTop: 4 }}>
          <FadeSlide delay={10} fromY={20}>
            <div
              style={{
                background: CYCLE.white,
                border: `2px solid ${CYCLE.nameNode}`,
                borderRadius: 18,
                padding: "22px 24px",
                boxShadow: "0 12px 28px rgba(0,0,0,0.06)",
                minHeight: 160,
              }}
            >
              <div
                style={{
                  fontFamily: `${FONT.mono}, monospace`,
                  fontSize: 13,
                  color: CYCLE.nameNode,
                  letterSpacing: 1.2,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                INTUITION
              </div>
              <div
                style={{
                  fontFamily: `${FONT.display}, sans-serif`,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1.35,
                  color: CYCLE.ink,
                }}
              >
                {beat.note}
              </div>
            </div>
          </FadeSlide>

          <div
            style={{
              marginTop: 18,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {[
              { t: "GRAY", d: "on the recursion stack", c: CYCLE.grayNode },
              { t: "BLACK", d: "subtree fully explored", c: CYCLE.blackNode },
              { t: "back edge", d: "neighbor is GRAY → cycle", c: CYCLE.alert },
            ].map((row, idx) => {
              const o = clamp01(frame, 60 + idx * 40, 90 + idx * 40);
              return (
                <div
                  key={row.t}
                  style={{
                    opacity: o,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: CYCLE.white,
                    borderRadius: 12,
                    padding: "12px 16px",
                    border: `1.5px solid ${CYCLE.line}`,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 99,
                      background: row.c,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: `${FONT.mono}, monospace`,
                        fontWeight: 700,
                        fontSize: 14,
                        color: row.c,
                      }}
                    >
                      {row.t}
                    </div>
                    <div style={{ fontSize: 14, color: CYCLE.muted }}>{row.d}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </SceneChrome>
  );
};

/** Positions for the live DFS graph */
const DFS_POS = {
  A: { x: 420, y: 280 },
  B: { x: 760, y: 280 },
  C: { x: 760, y: 520 },
  D: { x: 1100, y: 280 },
} as const;

type DfsStep = {
  until: number;
  paints: Record<"A" | "B" | "C" | "D", NodePaint>;
  edges: Partial<Record<"AB" | "BC" | "CA" | "BD", string>>;
  stack: string[];
  status: string;
  caption: string;
};

const DFS_STEPS: DfsStep[] = [
  {
    until: 90,
    paints: { A: "white", B: "white", C: "white", D: "white" },
    edges: {},
    stack: [],
    status: "Ready — start dfs(A)",
    caption: "Graph: A→B→C→A, plus a side branch B→D. Watch the paints.",
  },
  {
    until: 220,
    paints: { A: "gray", B: "white", C: "white", D: "white" },
    edges: { AB: CYCLE.grayNode },
    stack: ["A"],
    status: "dfs(A) → paint A GRAY",
    caption: "Enter A. Gray means A is on the active path.",
  },
  {
    until: 360,
    paints: { A: "gray", B: "gray", C: "white", D: "white" },
    edges: { AB: CYCLE.grayNode, BC: CYCLE.grayNode },
    stack: ["A", "B"],
    status: "dfs(B) → paint B GRAY",
    caption: "Follow A→B. Path is now A → B.",
  },
  {
    until: 520,
    paints: { A: "gray", B: "gray", C: "gray", D: "white" },
    edges: { AB: CYCLE.grayNode, BC: CYCLE.grayNode },
    stack: ["A", "B", "C"],
    status: "dfs(C) → paint C GRAY",
    caption: "From B we take C first. Path: A → B → C.",
  },
  {
    until: 720,
    paints: { A: "alert", B: "gray", C: "gray", D: "white" },
    edges: {
      AB: CYCLE.grayNode,
      BC: CYCLE.grayNode,
      CA: CYCLE.backEdge,
    },
    stack: ["A", "B", "C"],
    status: "CYCLE FOUND — C→A hits GRAY",
    caption: "C→A points at gray A. Back edge. Loop: A → B → C → A.",
  },
  {
    until: 1200,
    paints: { A: "alert", B: "gray", C: "gray", D: "white" },
    edges: {
      AB: CYCLE.grayNode,
      BC: CYCLE.grayNode,
      CA: CYCLE.backEdge,
    },
    stack: ["A", "B", "C"],
    status: "return True — done early",
    caption: "We can stop. No need to visit D. Gray-on-path was enough.",
  },
];

/** Scene 4 — Live DFS animation */
export const DfsAnimationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const step =
    DFS_STEPS.find((s) => frame < s.until) ?? DFS_STEPS[DFS_STEPS.length - 1];
  const pulse = (Math.sin(frame / 6) + 1) / 2;
  const found = step.status.includes("CYCLE");

  return (
    <SceneChrome
      step="SCENE 04  ·  ANIMATION"
      title="Catch the cycle"
      subtitle="Same DFS, now moving. Orange = gray path. Red edge = the smoking gun."
    >
      <SoundCue src="sounds/appear.wav" from={20} />
      <SoundCue src="sounds/whoosh.wav" from={100} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={240} />
      <SoundCue src="sounds/appear.wav" from={380} />
      <SoundCue src="sounds/heartbeat.wav" from={540} volume={0.55} />
      <SoundCue src="sounds/heartbeat.wav" from={600} volume={0.4} />

      <AbsoluteFill style={{ top: 140 }}>
        <svg width={1920} height={700} viewBox="0 0 1920 700">
          <GraphDefs />

          <GraphEdge
            x1={DFS_POS.A.x}
            y1={DFS_POS.A.y}
            x2={DFS_POS.B.x}
            y2={DFS_POS.B.y}
            color={step.edges.AB ?? CYCLE.edge}
            width={step.edges.AB ? 4 : 3}
            progress={1}
          />
          <GraphEdge
            x1={DFS_POS.B.x}
            y1={DFS_POS.B.y}
            x2={DFS_POS.C.x}
            y2={DFS_POS.C.y}
            color={step.edges.BC ?? CYCLE.edge}
            width={step.edges.BC ? 4 : 3}
            progress={1}
          />
          <GraphEdge
            x1={DFS_POS.C.x}
            y1={DFS_POS.C.y}
            x2={DFS_POS.A.x}
            y2={DFS_POS.A.y}
            color={step.edges.CA ?? "#CBD5E1"}
            width={step.edges.CA ? 5 : 3}
            progress={1}
            bend={55}
            label={step.edges.CA ? "back edge" : undefined}
          />
          <GraphEdge
            x1={DFS_POS.B.x}
            y1={DFS_POS.B.y}
            x2={DFS_POS.D.x}
            y2={DFS_POS.D.y}
            color={step.edges.BD ?? CYCLE.edge}
            progress={1}
            dashed={!step.edges.BD}
          />

          {(["A", "B", "C", "D"] as const).map((id) => (
            <GraphNode
              key={id}
              x={DFS_POS[id].x}
              y={DFS_POS[id].y}
              label={id}
              paint={step.paints[id]}
              pulse={step.paints[id] === "alert" ? pulse : 0}
            />
          ))}

          {/* Status panel */}
          <g transform="translate(1280 160)">
            <rect
              width={520}
              height={120}
              rx={16}
              fill={found ? CYCLE.alertSoft : CYCLE.white}
              stroke={found ? CYCLE.alert : CYCLE.nameNode}
              strokeWidth={2.5}
              filter="url(#graphShadow)"
            />
            <text
              x={28}
              y={42}
              fill={found ? CYCLE.alert : CYCLE.nameNode}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              STATUS
            </text>
            <text
              x={28}
              y={82}
              fill={CYCLE.ink}
              fontSize={22}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              {step.status}
            </text>
          </g>

          {/* Stack panel */}
          <g transform="translate(1280 310)">
            <rect
              width={520}
              height={110}
              rx={16}
              fill={CYCLE.white}
              stroke={CYCLE.grayNode}
              strokeWidth={2}
              filter="url(#graphShadow)"
            />
            <text
              x={28}
              y={40}
              fill={CYCLE.grayNode}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              GRAY PATH (STACK)
            </text>
            <text
              x={28}
              y={78}
              fill={CYCLE.ink}
              fontSize={24}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              {step.stack.length ? `[ ${step.stack.join(" → ")} ]` : "[ ]"}
            </text>
          </g>

          {/* Legend */}
          <g transform="translate(1280 450)" opacity={0.95}>
            {(
              [
                ["white", "unvisited", CYCLE.white, CYCLE.whiteNode],
                ["gray", "on path", CYCLE.grayNodeSoft, CYCLE.grayNode],
                ["alert", "cycle hit", CYCLE.alertSoft, CYCLE.alert],
              ] as const
            ).map(([key, label, fill, stroke], i) => (
              <g key={key} transform={`translate(${i * 170} 0)`}>
                <circle cx={18} cy={18} r={14} fill={fill} stroke={stroke} strokeWidth={3} />
                <text
                  x={42}
                  y={24}
                  fill={CYCLE.muted}
                  fontSize={14}
                  fontFamily={`${FONT.body}, sans-serif`}
                >
                  {label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </AbsoluteFill>

      <Caption delay={8} text={step.caption} />
    </SceneChrome>
  );
};
