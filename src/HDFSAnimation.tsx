import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { COLORS, SCENE } from "./theme";
import { SceneFade } from "./components/SceneChrome";
import {
  ArchitectureSetupScene,
  DataSplitScene,
  FaultToleranceScene,
  ReadDataScene,
  WriteProcessScene,
} from "./scenes/StoryboardScenes";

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

export const HDFSAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        from={SCENE.architecture.start}
        durationInFrames={SCENE.architecture.duration}
      >
        <SceneFade durationInFrames={SCENE.architecture.duration}>
          <ArchitectureSetupScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.split.start} durationInFrames={SCENE.split.duration}>
        <SceneFade durationInFrames={SCENE.split.duration}>
          <DataSplitScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.write.start} durationInFrames={SCENE.write.duration}>
        <SceneFade durationInFrames={SCENE.write.duration}>
          <WriteProcessScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.fault.start} durationInFrames={SCENE.fault.duration}>
        <SceneFade durationInFrames={SCENE.fault.duration}>
          <FaultToleranceScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.read.start} durationInFrames={SCENE.read.duration}>
        <SceneFade durationInFrames={SCENE.read.duration} fade={10}>
          <ReadDataScene />
        </SceneFade>
      </Sequence>
    </AbsoluteFill>
  );
};
