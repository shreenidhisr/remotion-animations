import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { SEARCH, SEARCH_SCENE } from "./searchTheme";
import { SceneFade } from "./components/SceneChrome";
import {
  BinaryIntroScene,
  BinarySearchScene,
  LinearCodeScene,
  LinearIntuitionScene,
  LinearRevealScene,
  WelcomeScene,
} from "./scenes/SearchScenes";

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
 * Search algorithms explainer:
 * welcome → linear intuition → name it → C code → sorted optimize → binary search
 */
export const SearchAnimation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: SEARCH.bg }}>
      <Sequence
        from={SEARCH_SCENE.welcome.start}
        durationInFrames={SEARCH_SCENE.welcome.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.welcome.duration}>
          <WelcomeScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SEARCH_SCENE.linearIntuition.start}
        durationInFrames={SEARCH_SCENE.linearIntuition.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.linearIntuition.duration}>
          <LinearIntuitionScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SEARCH_SCENE.linearReveal.start}
        durationInFrames={SEARCH_SCENE.linearReveal.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.linearReveal.duration}>
          <LinearRevealScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SEARCH_SCENE.linearCode.start}
        durationInFrames={SEARCH_SCENE.linearCode.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.linearCode.duration}>
          <LinearCodeScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SEARCH_SCENE.binaryIntro.start}
        durationInFrames={SEARCH_SCENE.binaryIntro.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.binaryIntro.duration}>
          <BinaryIntroScene />
        </SceneFade>
      </Sequence>

      <Sequence
        from={SEARCH_SCENE.binarySearch.start}
        durationInFrames={SEARCH_SCENE.binarySearch.duration}
      >
        <SceneFade durationInFrames={SEARCH_SCENE.binarySearch.duration} fade={10}>
          <BinarySearchScene />
        </SceneFade>
      </Sequence>
    </AbsoluteFill>
  );
};
