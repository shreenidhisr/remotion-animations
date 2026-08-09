import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { COLORS, SCENE } from "./theme";
import { SceneFade } from "./components/SceneChrome";
import { GlossaryScene, TitleScene } from "./components/TitleAndGlossary";
import {
  ArchitectureScene,
  WriteScene,
} from "./scenes/ArchitectureAndWrite";
import {
  FaultScene,
  ReadScene,
  ReplicateScene,
  SummaryScene,
} from "./scenes/ReplicateReadFault";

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
      <Sequence from={SCENE.title.start} durationInFrames={SCENE.title.duration}>
        <SceneFade durationInFrames={SCENE.title.duration}>
          <TitleScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SCENE.glossary.start}
        durationInFrames={SCENE.glossary.duration}
      >
        <SceneFade durationInFrames={SCENE.glossary.duration}>
          <GlossaryScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SCENE.architecture.start}
        durationInFrames={SCENE.architecture.duration}
      >
        <SceneFade durationInFrames={SCENE.architecture.duration}>
          <ArchitectureScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.write.start} durationInFrames={SCENE.write.duration}>
        <SceneFade durationInFrames={SCENE.write.duration}>
          <WriteScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SCENE.replicate.start}
        durationInFrames={SCENE.replicate.duration}
      >
        <SceneFade durationInFrames={SCENE.replicate.duration}>
          <ReplicateScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.read.start} durationInFrames={SCENE.read.duration}>
        <SceneFade durationInFrames={SCENE.read.duration}>
          <ReadScene />
        </SceneFade>
      </Sequence>

      <Sequence from={SCENE.fault.start} durationInFrames={SCENE.fault.duration}>
        <SceneFade durationInFrames={SCENE.fault.duration}>
          <FaultScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SCENE.summary.start}
        durationInFrames={SCENE.summary.duration}
      >
        <SceneFade durationInFrames={SCENE.summary.duration} fade={10}>
          <SummaryScene />
        </SceneFade>
      </Sequence>
    </AbsoluteFill>
  );
};
