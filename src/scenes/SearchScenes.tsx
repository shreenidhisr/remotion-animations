import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DEMO_ARRAY,
  DEMO_TARGET,
  FONT,
  SEARCH,
} from "../searchTheme";
import { Caption, FadeSlide, SceneChrome } from "../components/SceneChrome";
import { SoundCue } from "../components/TitleAndGlossary";
import {
  ArrayRow,
  arrayLayout,
  clamp01,
  PointerArrow,
  RangeBracket,
  SearchDefs,
  TargetBadge,
  type CellState,
} from "../components/objects/SearchObjects";

/** Scene 1 — Welcome */
export const WelcomeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const title = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const sub = clamp01(frame, 40, 70);
  const cards = clamp01(frame, 90, 130);
  const lineW = interpolate(frame, [50, 90], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SEARCH.bg,
        fontFamily: `${FONT.body}, sans-serif`,
        color: SEARCH.ink,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 25% 20%, ${SEARCH.activeSoft}88, transparent 45%), radial-gradient(circle at 75% 80%, ${SEARCH.targetSoft}99, transparent 42%)`,
          pointerEvents: "none",
        }}
      />
      <SoundCue src="sounds/appear.wav" from={6} />
      <SoundCue src="sounds/whoosh.wav" from={40} volume={0.3} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            fontFamily: `${FONT.mono}, monospace`,
            fontSize: 16,
            letterSpacing: 3,
            color: SEARCH.muted,
            marginBottom: 20,
            opacity: interpolate(title, [0, 1], [0, 1]),
          }}
        >
          WELCOME TO THE CHANNEL
        </div>
        <h1
          style={{
            margin: 0,
            fontFamily: `${FONT.display}, sans-serif`,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: -1.5,
            textAlign: "center",
            lineHeight: 1.05,
            transform: `translateY(${interpolate(title, [0, 1], [36, 0])}px)`,
            opacity: interpolate(title, [0, 1], [0, 1]),
          }}
        >
          Understanding Search
        </h1>
        <div
          style={{
            width: lineW,
            height: 4,
            background: SEARCH.active,
            borderRadius: 2,
            marginTop: 28,
            marginBottom: 28,
          }}
        />
        <p
          style={{
            margin: 0,
            fontSize: 26,
            color: SEARCH.muted,
            textAlign: "center",
            maxWidth: 820,
            lineHeight: 1.45,
            opacity: sub,
            transform: `translateY(${interpolate(sub, [0, 1], [20, 0])}px)`,
          }}
        >
          How do we find one value inside a list? Today we build intuition first —
          then write it in C.
        </p>

        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 48,
            opacity: cards,
            transform: `translateY(${interpolate(cards, [0, 1], [24, 0])}px)`,
          }}
        >
          {[
            { t: "Build intuition", c: SEARCH.active },
            { t: "Linear search", c: SEARCH.target },
            { t: "Binary search", c: SEARCH.mid },
          ].map((item) => (
            <div
              key={item.t}
              style={{
                background: SEARCH.white,
                border: `2px solid ${item.c}`,
                borderRadius: 14,
                padding: "14px 22px",
                fontFamily: `${FONT.mono}, monospace`,
                fontWeight: 700,
                fontSize: 15,
                color: item.c,
              }}
            >
              {item.t}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

type LinearStep = {
  until: number;
  activeIndex: number;
  caption: string;
};

const LINEAR_STEPS: LinearStep[] = [
  {
    until: 120,
    activeIndex: -1,
    caption: "Imagine a row of numbers. Somewhere in here is the value we want.",
  },
  {
    until: 240,
    activeIndex: 0,
    caption: "We don't know where it is — so we start at the beginning.",
  },
  {
    until: 360,
    activeIndex: 1,
    caption: "Check the first slot. Not a match? Move to the next.",
  },
  {
    until: 480,
    activeIndex: 2,
    caption: "Still not there. Keep going — one cell at a time.",
  },
  {
    until: 600,
    activeIndex: 3,
    caption: "Each step only looks at one element. Simple, but thorough.",
  },
  {
    until: 720,
    activeIndex: 4,
    caption: "We keep walking until…",
  },
  {
    until: 900,
    activeIndex: 4,
    caption: "…we find it! Value 22 lives at index 4.",
  },
];

/** Scene 2 — Linear intuition (no name yet) */
export const LinearIntuitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const step =
    LINEAR_STEPS.find((s) => frame < s.until) ??
    LINEAR_STEPS[LINEAR_STEPS.length - 1];
  const { step: cellStep, originX } = arrayLayout(DEMO_ARRAY.length);
  const pulse =
    step.activeIndex === 4 && frame > 720
      ? (Math.sin(frame / 8) + 1) / 2
      : 0;

  const getState = (i: number): CellState => {
    if (i === step.activeIndex && step.activeIndex === 4 && frame >= 720)
      return "found";
    if (i === step.activeIndex) return "active";
    if (step.activeIndex > i) return "checked";
    return "default";
  };

  const rowIn = clamp01(frame, 0, 30);

  return (
    <SceneChrome
      step="PART 01  ·  INTUITION"
      title="Hunt for a value"
      subtitle="No fancy tricks yet — just look, compare, and move forward."
    >
      <SoundCue src="sounds/whoosh.wav" from={8} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={120} />
      <SoundCue src="sounds/appear.wav" from={240} />
      <SoundCue src="sounds/appear.wav" from={360} />
      <SoundCue src="sounds/appear.wav" from={480} />
      <SoundCue src="sounds/heartbeat.wav" from={720} volume={0.45} />

      <AbsoluteFill style={{ top: 160, opacity: rowIn }}>
        <svg width={1920} height={720} viewBox="0 0 1920 720">
          <SearchDefs />
          <TargetBadge x={1520} y={80} target={DEMO_TARGET} opacity={clamp01(frame, 30, 60)} />
          <g transform={`translate(0 ${clamp01(frame, 20, 50) * 40})`}>
            <ArrayRow
              values={DEMO_ARRAY}
              originX={originX}
              originY={200}
              getState={getState}
            />
            {step.activeIndex >= 0 ? (
              <PointerArrow
                x={originX + step.activeIndex * cellStep}
                y={160}
                label="check"
                opacity={clamp01(frame, step.until - 90, step.until - 60)}
              />
            ) : null}
          </g>
          {pulse > 0 ? (
            <text
              x={originX + 4 * cellStep + 44}
              y={340}
              textAnchor="middle"
              fill={SEARCH.found}
              fontSize={22}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
              opacity={pulse}
            >
              Match!
            </text>
          ) : null}
        </svg>
      </AbsoluteFill>

      <Caption delay={40} text={step.caption} />
    </SceneChrome>
  );
};

/** Scene 3 — Name it: Linear Search */
export const LinearRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { step: cellStep, originX } = arrayLayout(DEMO_ARRAY.length);

  const labelIn = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const arrowProg = clamp01(frame, 80, 200);

  return (
    <SceneChrome
      step="PART 01  ·  THE NAME"
      title="Linear Search"
      subtitle="Check each element, one after another, until we find the target or run out of list."
    >
      <SoundCue src="sounds/appear.wav" from={12} />
      <SoundCue src="sounds/whoosh.wav" from={80} volume={0.3} />

      <AbsoluteFill style={{ top: 150 }}>
        <svg width={1920} height={700} viewBox="0 0 1920 700">
          <SearchDefs />
          <ArrayRow
            values={DEMO_ARRAY}
            originX={originX}
            originY={220}
            getState={(i) =>
              i < 4 ? "checked" : i === 4 ? "found" : "default"
            }
          />
          {/* Animated scan line */}
          <line
            x1={originX + interpolate(arrowProg, [0, 1], [0, 4 * cellStep + 44])}
            y1={200}
            x2={originX + interpolate(arrowProg, [0, 1], [44, 4 * cellStep + 44])}
            y2={200}
            stroke={SEARCH.active}
            strokeWidth={3}
            strokeDasharray="8 6"
            opacity={0.7}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            left: 56,
            top: 420,
            right: 56,
            display: "flex",
            justifyContent: "center",
            gap: 32,
            opacity: interpolate(labelIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(labelIn, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              background: SEARCH.white,
              border: `2px solid ${SEARCH.active}`,
              borderRadius: 16,
              padding: "20px 28px",
              maxWidth: 420,
              boxShadow: "0 12px 28px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                fontFamily: `${FONT.mono}, monospace`,
                fontSize: 13,
                color: SEARCH.active,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              PATTERN
            </div>
            <div style={{ fontSize: 20, lineHeight: 1.4 }}>
              One element per step. Worst case: check every slot.
            </div>
          </div>
          <div
            style={{
              background: SEARCH.activeSoft,
              borderRadius: 16,
              padding: "20px 28px",
              fontFamily: `${FONT.mono}, monospace`,
              fontWeight: 700,
              fontSize: 18,
              color: SEARCH.active,
            }}
          >
            O(n) time · works on any order
          </div>
        </div>
      </AbsoluteFill>

      <Caption
        delay={100}
        text="This is linear search — sequential, simple, and always correct."
      />
    </SceneChrome>
  );
};

type CodeLine = { text: string; kind?: "code" | "comment" | "blank" };

const LINEAR_CODE: CodeLine[] = [
  { text: "int linear_search(int arr[], int n, int target) {", kind: "code" },
  { text: "    for (int i = 0; i < n; i++) {", kind: "code" },
  { text: "        if (arr[i] == target)", kind: "code" },
  { text: "            return i;      // found at index i", kind: "code" },
  { text: "    }", kind: "code" },
  { text: "    return -1;             // not in array", kind: "code" },
  { text: "}", kind: "code" },
];

const LINEAR_CODE_BEATS: { until: number; lines: number[]; note: string }[] = [
  {
    until: 80,
    lines: [],
    note: "Linear search in C — a loop that walks the array.",
  },
  {
    until: 200,
    lines: [1],
    note: "① for loops from i = 0 to n − 1 — every index.",
  },
  {
    until: 380,
    lines: [2, 3],
    note: "② Compare arr[i] with target. Match → return that index.",
  },
  {
    until: 550,
    lines: [5],
    note: "③ Loop ends with no match → return −1 (not found).",
  },
  {
    until: 750,
    lines: [0, 1, 2, 3, 5, 6],
    note: "That's the whole algorithm — no recursion, no setup.",
  },
];

/** Scene 4 — Linear search C code */
export const LinearCodeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const beat =
    LINEAR_CODE_BEATS.find((b) => frame < b.until) ??
    LINEAR_CODE_BEATS[LINEAR_CODE_BEATS.length - 1];
  const panelIn = clamp01(frame, 0, 24);

  return (
    <SceneChrome
      step="PART 01  ·  CODE"
      title="Linear search in C"
      subtitle="Walk the code line by line — same intuition we just animated."
    >
      <SoundCue src="sounds/appear.wav" from={12} />
      <SoundCue src="sounds/appear.wav" from={200} />
      <SoundCue src="sounds/appear.wav" from={380} />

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
        <div
          style={{
            flex: 1.2,
            background: SEARCH.codeBg,
            borderRadius: 18,
            padding: "22px 20px",
            boxShadow: "0 18px 40px rgba(15,23,42,0.25)",
            fontFamily: `${FONT.mono}, monospace`,
          }}
        >
          {LINEAR_CODE.map((line, i) => {
            const active = beat.lines.includes(i);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  minHeight: 32,
                  padding: "2px 10px",
                  borderRadius: 7,
                  background: active ? "rgba(56,189,248,0.18)" : "transparent",
                  borderLeft: active
                    ? `3px solid ${SEARCH.codeAccent}`
                    : "3px solid transparent",
                }}
              >
                <span style={{ width: 32, color: "#64748B", fontSize: 12 }}>
                  {line.kind === "blank" ? "" : i + 1}
                </span>
                <span
                  style={{
                    color:
                      line.kind === "comment"
                        ? SEARCH.codeComment
                        : active
                          ? SEARCH.highlight
                          : SEARCH.codeInk,
                    fontSize: 17,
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

        <div style={{ flex: 0.85, paddingTop: 4 }}>
          <FadeSlide delay={10}>
            <div
              style={{
                background: SEARCH.white,
                border: `2px solid ${SEARCH.active}`,
                borderRadius: 18,
                padding: "22px 24px",
                boxShadow: "0 12px 28px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: `${FONT.mono}, monospace`,
                  fontSize: 13,
                  color: SEARCH.active,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                WALKTHROUGH
              </div>
              <div
                style={{
                  fontFamily: `${FONT.display}, sans-serif`,
                  fontSize: 24,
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

/** Scene 5 — Sorted array optimization intro */
export const BinaryIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { step: cellStep, originX } = arrayLayout(DEMO_ARRAY.length);

  const sorted = spring({
    frame: frame - 30,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const question = clamp01(frame, 200, 280);
  const split = clamp01(frame, 400, 520);

  return (
    <SceneChrome
      step="PART 02  ·  OPTIMIZE"
      title="What if the array is sorted?"
      subtitle="Order is a hint. We don't have to start from the left every time."
    >
      <SoundCue src="sounds/whoosh.wav" from={10} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={200} />
      <SoundCue src="sounds/appear.wav" from={420} />

      <AbsoluteFill style={{ top: 160 }}>
        <svg width={1920} height={720} viewBox="0 0 1920 720">
          <SearchDefs />
          <text
            x={960}
            y={100}
            textAnchor="middle"
            fill={SEARCH.mid}
            fontSize={18}
            fontFamily={`${FONT.mono}, monospace`}
            fontWeight={700}
            opacity={interpolate(sorted, [0, 1], [0, 1])}
          >
            SORTED · ascending
          </text>
          <ArrayRow
            values={DEMO_ARRAY}
            originX={originX}
            originY={180}
            getState={() => "default"}
          />

          {/* Compare linear vs binary hint */}
          <g opacity={question}>
            <text
              x={480}
              y={380}
              textAnchor="middle"
              fill={SEARCH.muted}
              fontSize={18}
              fontFamily={`${FONT.body}, sans-serif`}
            >
              Linear: still check one-by-one
            </text>
            <text
              x={1440}
              y={380}
              textAnchor="middle"
              fill={SEARCH.mid}
              fontSize={20}
              fontFamily={`${FONT.display}, sans-serif`}
              fontWeight={700}
            >
              Binary: jump to the middle!
            </text>
          </g>

          <g opacity={split}>
            <RangeBracket
              startX={originX}
              endX={originX + 7 * cellStep + 44}
              y={300}
              label="whole array"
              color={SEARCH.mid}
              progress={split}
            />
            <PointerArrow
              x={originX + 3 * cellStep}
              y={120}
              label="mid"
              color={SEARCH.mid}
              opacity={split}
            />
          </g>
        </svg>
      </AbsoluteFill>

      <Caption
        delay={120}
        text={
          split < 0.5
            ? "Sorted data lets us eliminate half the list each step — that's binary search."
            : "Pick mid, compare, then only search the left or right half."
        }
      />
    </SceneChrome>
  );
};

type BinaryStep = {
  until: number;
  low: number;
  high: number;
  mid: number;
  caption: string;
  found?: boolean;
};

const BINARY_STEPS: BinaryStep[] = [
  {
    until: 100,
    low: 0,
    high: 7,
    mid: 3,
    caption: "low=0, high=7. Mid index 3 holds 18. Target 22 is larger → go right.",
  },
  {
    until: 280,
    low: 4,
    high: 7,
    mid: 5,
    caption: "New range [4..7]. Mid is 31. 22 is smaller → search the left half.",
  },
  {
    until: 460,
    low: 4,
    high: 4,
    mid: 4,
    caption: "Only one candidate left. arr[4] == 22. Found!",
    found: true,
  },
  {
    until: 600,
    low: 4,
    high: 4,
    mid: 4,
    caption: "Three comparisons instead of five — binary search scales to huge arrays.",
    found: true,
  },
];

const BINARY_CODE: CodeLine[] = [
  { text: "int binary_search(int arr[], int n, int target) {", kind: "code" },
  { text: "    int low = 0, high = n - 1;", kind: "code" },
  { text: "    while (low <= high) {", kind: "code" },
  { text: "        int mid = low + (high - low) / 2;", kind: "code" },
  { text: "        if (arr[mid] == target) return mid;", kind: "code" },
  { text: "        if (arr[mid] < target)", kind: "code" },
  { text: "            low = mid + 1;", kind: "code" },
  { text: "        else", kind: "code" },
  { text: "            high = mid - 1;", kind: "code" },
  { text: "    }", kind: "code" },
  { text: "    return -1;", kind: "code" },
  { text: "}", kind: "code" },
];

/** Scene 6 — Binary search animation + C snippet */
export const BinarySearchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const step =
    BINARY_STEPS.find((s) => frame < s.until) ??
    BINARY_STEPS[BINARY_STEPS.length - 1];
  const { step: cellStep, originX } = arrayLayout(DEMO_ARRAY.length);
  const showCode = frame >= 320;
  const pulse = step.found ? (Math.sin(frame / 8) + 1) / 2 : 0;

  const getState = (i: number): CellState => {
    if (step.found && i === step.mid) return "found";
    if (i === step.mid) return "active";
    if (i < step.low || i > step.high) return "eliminated";
    return "default";
  };

  const bracketStart = originX + step.low * cellStep;
  const bracketEnd = originX + step.high * cellStep + 88;

  const codeHighlight =
    step.found
      ? [4]
      : step.mid === 3
        ? [3, 5, 6]
        : [3, 7, 8];

  return (
    <SceneChrome
      step="PART 02  ·  BINARY SEARCH"
      title="Binary search"
      subtitle="Halve the search space each step — requires a sorted array."
    >
      <SoundCue src="sounds/appear.wav" from={16} />
      <SoundCue src="sounds/whoosh.wav" from={100} volume={0.28} />
      <SoundCue src="sounds/appear.wav" from={280} />
      <SoundCue src="sounds/heartbeat.wav" from={460} volume={0.5} />

      <AbsoluteFill style={{ top: 140 }}>
        <div
          style={{
            display: "flex",
            padding: "0 48px",
            gap: 24,
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: 1 }}>
            <svg width={1100} height={380} viewBox="0 0 1100 380">
              <SearchDefs />
              <TargetBadge x={900} y={10} target={DEMO_TARGET} />
              <ArrayRow
                values={DEMO_ARRAY}
                originX={originX - 200}
                originY={120}
                getState={getState}
                cellWidth={72}
                gap={10}
              />
              <RangeBracket
                startX={bracketStart - 200}
                endX={bracketEnd - 200}
                y={240}
                label={`[${step.low} .. ${step.high}]`}
                color={SEARCH.mid}
              />
              <PointerArrow
                x={originX - 200 + step.mid * (72 + 10)}
                y={80}
                label={`mid=${step.mid}`}
                color={SEARCH.mid}
              />
              {pulse > 0 ? (
                <text
                  x={originX - 200 + step.mid * 82 + 36}
                  y={300}
                  textAnchor="middle"
                  fill={SEARCH.found}
                  fontSize={20}
                  fontFamily={`${FONT.display}, sans-serif`}
                  fontWeight={700}
                  opacity={pulse}
                >
                  Found!
                </text>
              ) : null}
            </svg>
          </div>

          {showCode ? (
            <div
              style={{
                flex: 0.9,
                background: SEARCH.codeBg,
                borderRadius: 14,
                padding: "14px 16px",
                fontFamily: `${FONT.mono}, monospace`,
                opacity: clamp01(frame, 320, 360),
                boxShadow: "0 12px 32px rgba(15,23,42,0.2)",
              }}
            >
              <div
                style={{
                  color: SEARCH.codeComment,
                  fontSize: 12,
                  marginBottom: 8,
                  fontWeight: 600,
                }}
              >
                binary_search.c
              </div>
              {BINARY_CODE.map((line, i) => {
                const active = codeHighlight.includes(i);
                return (
                  <div
                    key={i}
                    style={{
                      minHeight: 24,
                      padding: "1px 8px",
                      borderRadius: 4,
                      background: active ? "rgba(139,92,246,0.2)" : "transparent",
                      borderLeft: active
                        ? `3px solid ${SEARCH.mid}`
                        : "3px solid transparent",
                    }}
                  >
                    <span
                      style={{
                        color: active ? SEARCH.highlight : SEARCH.codeInk,
                        fontSize: 14,
                        fontWeight: active ? 700 : 500,
                        whiteSpace: "pre",
                      }}
                    >
                      {line.text}
                    </span>
                  </div>
                );
              })}
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 12px",
                  background: "rgba(139,92,246,0.15)",
                  borderRadius: 8,
                  color: SEARCH.codeInk,
                  fontSize: 13,
                  lineHeight: 1.4,
                }}
              >
                O(log n) · sorted input only
              </div>
            </div>
          ) : null}
        </div>
      </AbsoluteFill>

      <Caption delay={30} text={step.caption} />
    </SceneChrome>
  );
};
