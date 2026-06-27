import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SceneIntro } from "./scenes/SceneIntro";
import { SceneEarlyLife } from "./scenes/SceneEarlyLife";
import { SceneSchool } from "./scenes/SceneSchool";
import { SceneFirstSigns } from "./scenes/SceneFirstSigns";
import { SceneCurrency } from "./scenes/SceneCurrency";
import { SceneInflation } from "./scenes/SceneInflation";
import { SceneEmpireCracks } from "./scenes/SceneEmpireCracks";
import { SceneTax } from "./scenes/SceneTax";
import { SceneNeighborsLeave } from "./scenes/SceneNeighborsLeave";
import { SceneSackOfRome } from "./scenes/SceneSackOfRome";
import { SceneOutro } from "./scenes/SceneOutro";

// Scene durations in seconds → convert to frames at 30fps
const FPS = 30;
const s = (seconds: number) => Math.round(seconds * FPS);

const SCENES = [
  { name: "intro",          duration: 30 },
  { name: "early_life",     duration: 34 },
  { name: "school",         duration: 26 },
  { name: "first_signs",    duration: 17 },
  { name: "currency",       duration: 29 },
  { name: "inflation",      duration: 64 },
  { name: "empire_cracks",  duration: 41 },
  { name: "tax",            duration: 21 },
  { name: "neighbors_leave",duration: 69 },
  { name: "sack_of_rome",   duration: 18 },
  { name: "outro",          duration: 14 },
] as const;

// Build cumulative start frames
let cumulativeFrames = 0;
const sceneTimings = SCENES.map((scene) => {
  const startFrame = cumulativeFrames;
  const durationInFrames = s(scene.duration);
  cumulativeFrames += durationInFrames;
  return { ...scene, startFrame, durationInFrames };
});

export const TOTAL_FRAMES = cumulativeFrames; // should be ~10890

export const RiseOfCapital: React.FC = () => {
  // Audio fade out
  return (
    <AbsoluteFill style={{ background: "#0d0d1a" }}>
      {/* Narration audio — place file at public/narration.mp3 */}
      <Audio src={staticFile("narration.mp3")} />

      {sceneTimings.map((scene) => (
        <Sequence
          key={scene.name}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          {scene.name === "intro"           && <SceneIntro />}
          {scene.name === "early_life"      && <SceneEarlyLife />}
          {scene.name === "school"          && <SceneSchool />}
          {scene.name === "first_signs"     && <SceneFirstSigns />}
          {scene.name === "currency"        && <SceneCurrency />}
          {scene.name === "inflation"       && <SceneInflation />}
          {scene.name === "empire_cracks"   && <SceneEmpireCracks />}
          {scene.name === "tax"             && <SceneTax />}
          {scene.name === "neighbors_leave" && <SceneNeighborsLeave />}
          {scene.name === "sack_of_rome"    && <SceneSackOfRome />}
          {scene.name === "outro"           && <SceneOutro />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
