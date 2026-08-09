import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { CYCLE, CYCLE_SCENE } from "./cycleTheme";
import { SceneFade } from "./components/SceneChrome";
import {
  CodeWalkthroughScene,
  DfsAnimationScene,
  IntuitionScene,
  ThreeColorsScene,
} from "./scenes/CycleDetectionScenes";

loadOutfit("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
loadPlex("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
loadPlexMono("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

/**
 * Cycle detection explainer:
 * intuition → three-color idea → code walkthrough → live DFS catch.
 */
export const CycleDetectionAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: CYCLE.bg }}>
      <Sequence
        from={CYCLE_SCENE.intuition.start}
        durationInFrames={CYCLE_SCENE.intuition.duration}
      >
        <SceneFade durationInFrames={CYCLE_SCENE.intuition.duration}>
          <IntuitionScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={CYCLE_SCENE.colors.start}
        durationInFrames={CYCLE_SCENE.colors.duration}
      >
        <SceneFade durationInFrames={CYCLE_SCENE.colors.duration}>
          <ThreeColorsScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={CYCLE_SCENE.code.start}
        durationInFrames={CYCLE_SCENE.code.duration}
      >
        <SceneFade durationInFrames={CYCLE_SCENE.code.duration}>
          <CodeWalkthroughScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={CYCLE_SCENE.dfs.start}
        durationInFrames={CYCLE_SCENE.dfs.duration}
      >
        <SceneFade durationInFrames={CYCLE_SCENE.dfs.duration} fade={10}>
          <DfsAnimationScene />
        </SceneFade>
      </Sequence>
    </AbsoluteFill>
  );
};
