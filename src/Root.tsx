import React from "react";
import { Composition } from "remotion";
import { HDFSAnimation } from "./HDFSAnimation";
import { LinkedListAnimation } from "./LinkedListAnimation";
import { SearchAnimation } from "./SearchAnimation";
import { FPS, TOTAL_FRAMES } from "./theme";
import { LL_TOTAL_FRAMES } from "./linkedListTheme";
import { SEARCH_TOTAL_FRAMES } from "./searchTheme";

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
        id="SearchAlgorithms"
        component={SearchAnimation}
        durationInFrames={SEARCH_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="LinkedLists"
        component={LinkedListAnimation}
        durationInFrames={LL_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
