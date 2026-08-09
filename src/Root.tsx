import React from "react";
import { Composition } from "remotion";
import { CycleDetectionAnimation } from "./CycleDetectionAnimation";
import { HDFSAnimation } from "./HDFSAnimation";
import { CYCLE_TOTAL_FRAMES } from "./cycleTheme";
import { FPS, TOTAL_FRAMES } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HDFSHowItWorks"
        component={HDFSAnimation}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CycleDetection"
        component={CycleDetectionAnimation}
        durationInFrames={CYCLE_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
