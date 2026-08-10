import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  FONT,
  LL,
  QUEUE_TRACKS,
  clamp01,
} from "../linkedListTheme";
import { Caption, FadeSlide, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  CDMixtape,
  ContiguousMemory,
  ErrorDialog,
  FriendAddBubble,
  HeadPointer,
  HeapBlock,
  HorizontalPtr,
  LLDefs,
  LinkedNode,
  NodePointerArrow,
  PhoneFrame,
  QueueTrackRow,
  ReservedBlock,
} from "../components/objects/LinkedListObjects";

const NODE_ADDRS = [
  "0x7FFF5A40",
  "0x7FFF6B20",
  "0x7FFF8C10",
  "0x7FFF9D00",
  "0x7FFFAEF0",
];

/** Part 1 — The Pitch: Spotify queue hook */
export const PitchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const visibleTracks = Math.min(
    QUEUE_TRACKS.length,
    Math.floor(interpolate(frame, [60, 280], [1, 6], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })),
  );

  const friendBubbles = [
    { at: 120, track: 0 },
    { at: 200, track: 1 },
    { at: 300, track: 2 },
    { at: 420, track: 3 },
    { at: 540, track: 4 },
  ];

  const showError = clamp01(frame, 620, 700);
  const errorFade = clamp01(frame, 700, 760);
  const showReserved = clamp01(frame, 660, 740);
  const reservedFade = clamp01(frame, 740, 800);

  const linkReveal = clamp01(frame, 780, 920);
  const titleReveal = spring({
    frame: frame - 900,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  const nodePositions = [
    { x: 720, y: 280 },
    { x: 1040, y: 220 },
    { x: 1360, y: 320 },
    { x: 1040, y: 480 },
    { x: 720, y: 540 },
  ];

  return (
    <SceneChrome
      step="PART 1  ·  THE HOOK"
      title="Your 'Up Next' queue at a party"
      subtitle="Everyone adds songs on the fly — no freeze, no fixed size."
    >
      <SoundCue src="sounds/appear.wav" from={10} />
      <SoundCue src="sounds/click.wav" from={120} volume={0.35} />
      <SoundCue src="sounds/click.wav" from={200} volume={0.35} />
      <SoundCue src="sounds/click.wav" from={300} volume={0.35} />
      <SoundCue src="sounds/click.wav" from={420} volume={0.35} />
      <SoundCue src="sounds/whoosh.wav" from={780} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={900} />

      <AbsoluteFill style={{ top: 140 }}>
        <svg width={1920} height={900} viewBox="0 0 1920 900">
          <LLDefs />

          {/* Phone UI */}
          <PhoneFrame
            x={80}
            y={60}
            opacity={interpolate(phoneIn, [0, 1], [0, 1])}
            scale={interpolate(phoneIn, [0, 1], [0.88, 1])}
          >
            <text
              x={24}
              y={68}
              fill="#fff"
              fontSize={20}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Up Next
            </text>
            <text
              x={24}
              y={92}
              fill="#b3b3b3"
              fontSize={12}
              fontFamily={`${FONT.mono}, monospace`}
            >
              queue · linked dynamically
            </text>
            <rect
              x={24}
              y={104}
              width={292}
              height={2}
              fill="#333"
            />
            {QUEUE_TRACKS.slice(0, visibleTracks).map((t, i) => {
              const rowIn = clamp01(frame, 60 + i * 50, 90 + i * 50);
              return (
                <QueueTrackRow
                  key={t.id}
                  x={24}
                  y={120 + i * 72}
                  trackId={t.id}
                  title={t.title}
                  artist={t.artist}
                  isPlaying={i === 0}
                  opacity={rowIn}
                  highlight={i === visibleTracks - 1 && frame > 100 + i * 50 ? 0.8 : 0}
                />
              );
            })}
            {/* Now playing bar */}
            <rect x={0} y={520} width={340} height={88} fill={LL.spotifyCard} />
            <text x={24} y={548} fill="#b3b3b3" fontSize={10} fontFamily={`${FONT.mono}, monospace`}>
              NOW PLAYING
            </text>
            <text x={24} y={572} fill="#fff" fontSize={14} fontWeight={700} fontFamily={`${FONT.body}, sans-serif`}>
              {QUEUE_TRACKS[0].title}
            </text>
            <rect x={24} y={586} width={200} height={3} rx={1.5} fill="#535353" />
            <rect
              x={24}
              y={586}
              width={interpolate(frame % 90, [0, 90], [40, 180])}
              height={3}
              rx={1.5}
              fill={LL.spotify}
            />
          </PhoneFrame>

          {/* Friend add bubbles */}
          {friendBubbles.map((b, i) => {
            const show = frame >= b.at && frame < b.at + 90;
            const op = show
              ? clamp01(frame, b.at, b.at + 15) *
                (1 - clamp01(frame, b.at + 70, b.at + 90))
              : 0;
            const t = QUEUE_TRACKS[b.track];
            return (
              <FriendAddBubble
                key={i}
                x={400}
                y={100 + b.track * 72}
                friend={t.friend}
                track={t.title}
                opacity={op}
              />
            );
          })}

          {/* What arrays would do — error */}
          <ErrorDialog
            x={420}
            y={620}
            opacity={showError * (1 - errorFade)}
            shake={showError > 0.5 ? frame : 0}
          />

          {/* Wasteful reserved block */}
          <ReservedBlock
            x={420}
            y={480}
            size={340}
            opacity={showReserved * (1 - reservedFade)}
          />

          {/* Linked list chain reveal */}
          <g opacity={linkReveal}>
            <text
              x={1100}
              y={180}
              textAnchor="middle"
              fill={LL.pointer}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={700}
            >
              invisible links in memory →
            </text>
            <HeadPointer
              x={560}
              y={linkReveal > 0.3 ? 260 : 260}
              addr={NODE_ADDRS[0]}
              opacity={clamp01(frame, 800, 840)}
            />
            {QUEUE_TRACKS.slice(0, visibleTracks).map((t, i) => {
              const nodeIn = clamp01(frame, 820 + i * 40, 860 + i * 40);
              const pos = nodePositions[i] ?? { x: 720 + i * 120, y: 300 };
              return (
                <LinkedNode
                  key={t.id}
                  x={pos.x}
                  y={pos.y}
                  trackId={t.id}
                  addr={NODE_ADDRS[i]}
                  nextAddr={i < visibleTracks - 1 ? NODE_ADDRS[i + 1] : "NULL"}
                  opacity={nodeIn}
                  highlight="both"
                  scale={0.85}
                  showLabels={i < 3}
                />
              );
            })}
            {QUEUE_TRACKS.slice(0, visibleTracks - 1).map((_, i) => {
              const p = clamp01(frame, 860 + i * 50, 920 + i * 50);
              const from = nodePositions[i];
              const to = nodePositions[i + 1];
              if (!from || !to) return null;
              return (
                <NodePointerArrow
                  key={i}
                  x1={from.x + 280}
                  y1={from.y + 40}
                  x2={to.x}
                  y2={to.y + 40}
                  progress={p}
                  label={p > 0.7 ? "next*" : undefined}
                />
              );
            })}
          </g>

          {/* Big reveal title */}
          <g
            opacity={interpolate(titleReveal, [0, 1], [0, 1])}
            transform={`translate(960, 780) scale(${interpolate(titleReveal, [0, 1], [0.8, 1])})`}
          >
            <text
              textAnchor="middle"
              fill={LL.list}
              fontSize={52}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Linked Lists
            </text>
            <text
              y={36}
              textAnchor="middle"
              fill={LL.muted}
              fontSize={18}
              fontFamily={`${FONT.body}, sans-serif`}
            >
              the data structure behind infinite, flexible queues
            </text>
          </g>
        </svg>
      </AbsoluteFill>

      <Caption
        text="Each new song just attaches a tiny pointer — no re-copying the whole queue."
        delay={850}
      />
    </SceneChrome>
  );
};

/** Part 2 — Arrays vs Linked Lists */
export const ArraysVsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const split = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const arraySide = interpolate(split, [0, 1], [0, 1]);
  const listSide = interpolate(split, [0, 1], [0, 1]);

  const cdShow = clamp01(frame, 80, 140);
  const memShow = clamp01(frame, 160, 220);
  const overflowAt = clamp01(frame, 500, 580);
  const copyAnim = clamp01(frame, 600, 780);

  const heapShow = clamp01(frame, 200, 280);
  const nodeAdd = [
    clamp01(frame, 300, 360),
    clamp01(frame, 400, 460),
    clamp01(frame, 500, 560),
    clamp01(frame, 600, 660),
    clamp01(frame, 700, 760),
  ];

  const heapPositions = [
    { x: 1080, y: 200, addr: "0x7FFF5A40", id: 104 },
    { x: 1320, y: 340, addr: "0x7FFF8C10", id: 217 },
    { x: 1180, y: 500, addr: "0x7FFF6B20", id: 89 },
    { x: 1480, y: 440, addr: "0x7FFF9D00", id: 331 },
    { x: 1060, y: 620, addr: "0x7FFFAEF0", id: 156 },
  ];

  const ptrProgress = [
    clamp01(frame, 380, 440),
    clamp01(frame, 480, 540),
    clamp01(frame, 580, 640),
    clamp01(frame, 680, 740),
  ];

  return (
    <SceneChrome
      step="PART 2  ·  THE WHY"
      title="Arrays vs. Linked Lists"
      subtitle="CD mixtape (fixed) vs. streaming queue (flexible pointers)."
    >
      <SoundCue src="sounds/whoosh.wav" from={8} volume={0.25} />
      <SoundCue src="sounds/appear.wav" from={160} />
      <SoundCue src="sounds/click.wav" from={500} volume={0.4} />
      <SoundCue src="sounds/whoosh.wav" from={600} volume={0.3} />
      <SoundCue src="sounds/appear.wav" from={300} />

      <AbsoluteFill style={{ top: 148 }}>
        <svg width={1920} height={860} viewBox="0 0 1920 860">
          <LLDefs />

          {/* Divider */}
          <line
            x1={960}
            y1={40}
            x2={960}
            y2={780}
            stroke={LL.line}
            strokeWidth={2}
            strokeDasharray="6 8"
            opacity={arraySide}
          />

          {/* LEFT — Arrays */}
          <g opacity={arraySide}>
            <text
              x={480}
              y={60}
              textAnchor="middle"
              fill={LL.array}
              fontSize={28}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Array
            </text>
            <text
              x={480}
              y={88}
              textAnchor="middle"
              fill={LL.muted}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
            >
              fixed-size · contiguous memory
            </text>

            <CDMixtape
              x={380}
              y={110}
              tracks={overflowAt > 0.5 ? 16 : 15}
              maxTracks={15}
              opacity={cdShow}
              showFull={overflowAt > 0.5}
            />

            <ContiguousMemory
              x={200}
              y={360}
              slots={8}
              filled={overflowAt > 0.5 ? 8 : 7}
              label="arr[15] — contiguous RAM block"
              opacity={memShow}
              highlightOverflow={overflowAt > 0.5}
            />

            {/* Copy animation overlay */}
            {copyAnim > 0 ? (
              <g opacity={copyAnim}>
                <rect
                  x={160}
                  y={460}
                  width={640}
                  height={100}
                  rx={12}
                  fill={LL.arrayFixedSoft}
                  stroke={LL.arrayFixed}
                  strokeWidth={2}
                />
                <text
                  x={480}
                  y={500}
                  textAnchor="middle"
                  fill={LL.arrayFixed}
                  fontSize={16}
                  fontFamily={`${FONT.mono}, monospace`}
                  fontWeight={700}
                >
                  realloc + memcpy entire array → new CD
                </text>
                <text
                  x={480}
                  y={528}
                  textAnchor="middle"
                  fill={LL.muted}
                  fontSize={13}
                  fontFamily={`${FONT.body}, sans-serif`}
                >
                  O(n) copy every time you add track #16
                </text>
                {/* animated copy arrows */}
                {[0, 1, 2, 3].map((i) => (
                  <g key={i} transform={`translate(${240 + i * 100}, 545)`}>
                    <text
                      fill={LL.array}
                      fontSize={20}
                      fontFamily={`${FONT.mono}, monospace`}
                      opacity={interpolate(copyAnim, [0, 1], [1, 0.3])}
                    >
                      T{i + 1} →
                    </text>
                  </g>
                ))}
              </g>
            ) : null}

            {overflowAt > 0 ? (
              <text
                x={480}
                y={340}
                textAnchor="middle"
                fill={LL.arrayFixed}
                fontSize={15}
                fontFamily={`${FONT.mono}, monospace`}
                fontWeight={700}
                opacity={overflowAt}
              >
                ✗ Track #16 won't fit — need bigger array!
              </text>
            ) : null}
          </g>

          {/* RIGHT — Linked List */}
          <g opacity={listSide}>
            <text
              x={1440}
              y={60}
              textAnchor="middle"
              fill={LL.list}
              fontSize={28}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Linked List
            </text>
            <text
              x={1440}
              y={88}
              textAnchor="middle"
              fill={LL.muted}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
            >
              dynamic · scattered heap · O(1) insert
            </text>

            {/* Heap background */}
            <rect
              x={1000}
              y={110}
              width={860}
              height={620}
              rx={16}
              fill={LL.heap}
              opacity={heapShow * 0.9}
            />
            <text
              x={1020}
              y={140}
              fill={LL.heapAddr}
              fontSize={12}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={600}
              opacity={heapShow}
            >
              heap · non-contiguous allocations
            </text>

            {heapPositions.map((p, i) => (
              <HeapBlock
                key={i}
                x={p.x}
                y={p.y}
                addr={p.addr}
                trackId={p.id}
                opacity={nodeAdd[i]}
                pulse={nodeAdd[i] > 0.5 && frame % 30 < 15 ? 0.5 : 0}
              />
            ))}

            {/* Pointer arrows between scattered blocks */}
            {ptrProgress.map((p, i) => {
              const from = heapPositions[i];
              const to = heapPositions[i + 1];
              if (!from || !to) return null;
              return (
                <NodePointerArrow
                  key={i}
                  x1={from.x + 50}
                  y1={from.y + 32}
                  x2={to.x + 50}
                  y2={to.y + 32}
                  progress={p}
                  color={LL.list}
                  label={p > 0.6 ? `→ ${to.addr}` : undefined}
                />
              );
            })}

            {/* Add new node — just malloc + link */}
            {nodeAdd[4] > 0.5 ? (
              <g opacity={nodeAdd[4]}>
                <rect
                  x={1020}
                  y={700}
                  width={520}
                  height={56}
                  rx={10}
                  fill={LL.listSoft}
                  stroke={LL.list}
                  strokeWidth={2}
                />
                <text
                  x={1280}
                  y={734}
                  textAnchor="middle"
                  fill={LL.list}
                  fontSize={14}
                  fontFamily={`${FONT.mono}, monospace`}
                  fontWeight={700}
                >
                  new_node = malloc(sizeof(Node));  prev→next = new_node;
                </text>
              </g>
            ) : null}
          </g>

          {/* Bottom comparison */}
          <g opacity={clamp01(frame, 900, 1000)}>
            <rect
              x={200}
              y={790}
              width={1520}
              height={52}
              rx={12}
              fill={LL.white}
              stroke={LL.line}
              strokeWidth={1.5}
            />
            <text
              x={960}
              y={822}
              textAnchor="middle"
              fill={LL.ink}
              fontSize={15}
              fontFamily={`${FONT.body}, sans-serif`}
            >
              <tspan fill={LL.array} fontWeight={700}>Array</tspan>
              <tspan fill={LL.muted}> = fixed row in memory · </tspan>
              <tspan fill={LL.list} fontWeight={700}>Linked List</tspan>
              <tspan fill={LL.muted}> = songs anywhere + pointers keep order</tspan>
            </text>
          </g>
        </svg>
      </AbsoluteFill>

      <Caption
        text="Linked lists store data wherever there's free space — pointers stitch the queue together."
        delay={950}
      />
    </SceneChrome>
  );
};

const NODE_CODE = [
  { text: "#include <stdio.h>", kind: "code" },
  { text: "#include <stdlib.h>", kind: "code" },
  { text: "", kind: "blank" },
  { text: "// Blueprint for one song in the queue", kind: "comment" },
  { text: "struct Node {", kind: "struct" },
  { text: "    int track_id;       // Song #104", kind: "field-data" },
  { text: "    struct Node* next;  // → next song", kind: "field-ptr" },
  { text: "};", kind: "struct" },
];

const CODE_BEATS: { until: number; lines: number[]; note: string; highlight: "data" | "ptr" | "both" | "none" }[] = [
  {
    until: 120,
    lines: [],
    note: "In C, one queue item is a Node — a struct with exactly two fields.",
    highlight: "none",
  },
  {
    until: 350,
    lines: [4],
    note: "struct Node { … } — the blueprint for every song in the chain.",
    highlight: "both",
  },
  {
    until: 600,
    lines: [5],
    note: "Left half: Song Data — track_id holds the actual payload (e.g. Song #104).",
    highlight: "data",
  },
  {
    until: 900,
    lines: [6],
    note: "Right half: next pointer — the memory address of the next Node (or NULL).",
    highlight: "ptr",
  },
  {
    until: 1350,
    lines: [0, 1, 4, 5, 6, 7],
    note: "Two fields. That's the entire node. Pointers do the rest.",
    highlight: "both",
  },
];

/** Part 3 — Node structure + C code */
export const NodeStructureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat =
    CODE_BEATS.find((b) => frame < b.until) ??
    CODE_BEATS[CODE_BEATS.length - 1];

  const diagramIn = spring({
    frame: frame - 15,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const chainNodes = [
    { id: 104, addr: "0x7FFF5A40", next: "0x7FFF6B20" },
    { id: 217, addr: "0x7FFF6B20", next: "0x7FFF8C10" },
    { id: 89, addr: "0x7FFF8C10", next: "NULL" },
  ];

  const chainProgress = [
    clamp01(frame, 200, 280),
    clamp01(frame, 320, 400),
    clamp01(frame, 440, 520),
  ];

  return (
    <SceneChrome
      step="PART 3  ·  THE WHAT"
      title="The Node — two jobs, one struct"
      subtitle="Song Data on the left. Next Pointer on the right."
    >
      <SoundCue src="sounds/appear.wav" from={12} />
      <SoundCue src="sounds/appear.wav" from={350} />
      <SoundCue src="sounds/appear.wav" from={600} />
      <SoundCue src="sounds/click.wav" from={900} volume={0.35} />

      <AbsoluteFill
        style={{
          top: 150,
          left: 56,
          right: 56,
          bottom: 40,
          display: "grid",
          gridTemplateColumns: "1fr 420px",
          gap: 32,
          alignItems: "start",
        }}
      >
        {/* Left: visual diagram */}
        <div
          style={{
            minWidth: 0,
            opacity: interpolate(diagramIn, [0, 1], [0, 1]),
          }}
        >
          <svg
            width="100%"
            height={560}
            viewBox="0 0 980 560"
            preserveAspectRatio="xMidYMid meet"
          >
            <LLDefs />

            {/* Large annotated node — centered in left column */}
            <LinkedNode
              x={300}
              y={40}
              trackId={104}
              addr="0x7FFF5A40"
              nextAddr="0x7FFF6B20"
              highlight={beat.highlight}
              scale={1}
            />

            {/* Annotation arrows */}
            {beat.highlight === "data" || beat.highlight === "both" ? (
              <g opacity={clamp01(frame, 350, 400)}>
                <line
                  x1={370}
                  y1={18}
                  x2={370}
                  y2={32}
                  stroke={LL.dataHalf}
                  strokeWidth={2}
                  markerEnd="url(#ptrArrow)"
                />
                <text
                  x={370}
                  y={12}
                  textAnchor="middle"
                  fill={LL.dataHalf}
                  fontSize={13}
                  fontFamily={`${FONT.mono}, monospace`}
                  fontWeight={700}
                >
                  int track_id
                </text>
              </g>
            ) : null}

            {beat.highlight === "ptr" || beat.highlight === "both" ? (
              <g opacity={clamp01(frame, 600, 650)}>
                <line
                  x1={510}
                  y1={18}
                  x2={510}
                  y2={32}
                  stroke={LL.ptrHalf}
                  strokeWidth={2}
                />
                <text
                  x={510}
                  y={12}
                  textAnchor="middle"
                  fill={LL.ptrHalf}
                  fontSize={13}
                  fontFamily={`${FONT.mono}, monospace`}
                  fontWeight={700}
                >
                  struct Node* next
                </text>
              </g>
            ) : null}

            {/* Mini chain below */}
            <text
              x={490}
              y={175}
              textAnchor="middle"
              fill={LL.muted}
              fontSize={14}
              fontFamily={`${FONT.mono}, monospace`}
              fontWeight={600}
              opacity={chainProgress[0]}
            >
              three nodes · one chain
            </text>

            <HeadPointer
              x={120}
              y={210}
              addr="0x7FFF5A40"
              opacity={chainProgress[0]}
            />

            {chainNodes.map((n, i) => {
              const cx = 200 + i * 250;
              const cy = 230;
              return (
                <g key={n.id} opacity={chainProgress[i]}>
                  <LinkedNode
                    x={cx}
                    y={cy}
                    trackId={n.id}
                    addr={n.addr}
                    nextAddr={n.next === "NULL" ? null : n.next}
                    highlight="none"
                    scale={0.68}
                    showLabels={false}
                  />
                  {i < chainNodes.length - 1 ? (
                    <HorizontalPtr
                      x1={cx + 190}
                      y={cy + 36}
                      x2={cx + 250}
                      progress={chainProgress[i]}
                    />
                  ) : null}
                </g>
              );
            })}

            {/* Memory layout callout */}
            <g opacity={clamp01(frame, 700, 800)}>
              <rect
                x={80}
                y={390}
                width={820}
                height={90}
                rx={12}
                fill={LL.heap}
                stroke={LL.heapAddr}
                strokeWidth={1}
              />
              <text
                x={100}
                y={420}
                fill={LL.heapAddr}
                fontSize={12}
                fontFamily={`${FONT.mono}, monospace`}
              >
                sizeof(struct Node) = 16 bytes (8-byte int + 8-byte pointer on x86-64)
              </text>
              <text
                x={100}
                y={445}
                fill={LL.codeAccent}
                fontSize={12}
                fontFamily={`${FONT.mono}, monospace`}
              >
                Node* head = malloc(sizeof(struct Node));  // heap allocation
              </text>
              <text
                x={100}
                y={468}
                fill={LL.spotify}
                fontSize={12}
                fontFamily={`${FONT.mono}, monospace`}
              >
                head→next = new_node;  // O(1) append — no array copy
              </text>
            </g>
          </svg>
        </div>

        {/* Right: C code panel + walkthrough */}
        <div
          style={{
            width: 420,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <FadeSlide delay={20}>
            <div
              style={{
                background: LL.codeBg,
                borderRadius: 18,
                padding: "20px 18px",
                boxShadow: "0 18px 40px rgba(15,23,42,0.3)",
                fontFamily: `${FONT.mono}, monospace`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: LL.codeComment,
                  letterSpacing: 1.2,
                  marginBottom: 12,
                  fontWeight: 600,
                }}
              >
                node.c
              </div>
              {NODE_CODE.map((line, i) => {
                const active = beat.lines.includes(i);
                const color =
                  line.kind === "comment"
                    ? LL.codeComment
                    : line.kind === "struct"
                      ? LL.codeStruct
                      : line.kind === "field-data"
                        ? active
                          ? LL.dataHalf
                          : LL.codeInk
                        : line.kind === "field-ptr"
                          ? active
                            ? LL.ptrHalf
                            : LL.codeInk
                          : active
                            ? LL.highlight
                            : LL.codeInk;
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      minHeight: 28,
                      padding: "2px 8px",
                      borderRadius: 7,
                      background: active ? "rgba(56,189,248,0.12)" : "transparent",
                      borderLeft: active
                        ? `3px solid ${LL.codeAccent}`
                        : "3px solid transparent",
                    }}
                  >
                    <span style={{ width: 24, color: "#64748B", fontSize: 11 }}>
                      {line.kind === "blank" ? "" : i + 1}
                    </span>
                    <span
                      style={{
                        color,
                        fontSize: 14,
                        fontWeight: active ? 700 : 500,
                        whiteSpace: "pre",
                      }}
                    >
                      {line.text || " "}
                    </span>
                  </div>
                );
              })}
            </div>
          </FadeSlide>

          <FadeSlide delay={30}>
            <div
              style={{
                background: LL.white,
                border: `2px solid ${LL.list}`,
                borderRadius: 18,
                padding: "18px 20px",
                boxShadow: "0 12px 28px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: `${FONT.mono}, monospace`,
                  fontSize: 12,
                  color: LL.list,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                WALKTHROUGH
              </div>
              <div
                style={{
                  fontFamily: `${FONT.display}, sans-serif`,
                  fontSize: 19,
                  fontWeight: 700,
                  lineHeight: 1.35,
                }}
              >
                {beat.note}
              </div>
            </div>
          </FadeSlide>
        </div>
      </AbsoluteFill>
    </SceneChrome>
  );
};
