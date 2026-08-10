import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { LL, LL_SCENE } from "./linkedListTheme";
import { SceneFade } from "./components/SceneChrome";
import {
  ArraysVsScene,
  NodeStructureScene,
  PitchScene,
} from "./scenes/LinkedListScenes";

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
 * Linked Lists explainer — Spotify queue voiceover:
 * Part 1: The Pitch → Part 2: Arrays vs Linked Lists → Part 3: Node + C struct
 */
export const LinkedListAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: LL.bg }}>
      <Sequence
        from={LL_SCENE.pitch.start}
        durationInFrames={LL_SCENE.pitch.duration}
      >
        <SceneFade durationInFrames={LL_SCENE.pitch.duration}>
          <PitchScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={LL_SCENE.arraysVs.start}
        durationInFrames={LL_SCENE.arraysVs.duration}
      >
        <SceneFade durationInFrames={LL_SCENE.arraysVs.duration}>
          <ArraysVsScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={LL_SCENE.structure.start}
        durationInFrames={LL_SCENE.structure.duration}
      >
        <SceneFade durationInFrames={LL_SCENE.structure.duration} fade={10}>
          <NodeStructureScene />
        </SceneFade>
      </Sequence>
    </AbsoluteFill>
  );
};
