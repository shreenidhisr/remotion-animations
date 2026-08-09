import React from "react";
import { Composition } from "remotion";
import { HDFSAnimation } from "./HDFSAnimation";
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
    </>
  );
};
