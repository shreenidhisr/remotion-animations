import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadArchitects } from "@remotion/google-fonts/ArchitectsDaughter";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { COLORS, SCENE } from "./theme";
import { SceneFade } from "./components/SceneChrome";
import {
  ArchitectureSetupScene,
  DataSplitScene,
  FaultToleranceScene,
  ReadDataScene,
  WriteProcessScene,
} from "./scenes/StoryboardScenes";

loadCaveat("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
loadArchitects("normal", {
  weights: ["400"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
loadKalam("normal", {
  weights: ["400", "700"],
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
