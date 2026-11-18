import type { CorePose } from "./sceneState";

export interface ScenePreset {
  core: CorePose;
  shape: number; // particle shape index, fractional values blend between two shapes
}

// One preset per chapter (see data-scene on each section). Core x is a fraction of the
// "right side" offset: +1 right, -1 left, 0 centre.
export const SCENE_PRESETS: ScenePreset[] = [
  /* 0 hero       */ { core: { x: 1, y: 0.03, scale: 1, explode: 0, opacity: 1, spin: 0 }, shape: 0 },
  /* 1 about      */ { core: { x: 1.15, y: 0, scale: 0.7, explode: 0.9, opacity: 0.55, spin: 1 }, shape: 1 },
  /* 2 services   */ { core: { x: 0, y: 0, scale: 1.25, explode: 0.4, opacity: 0.22, spin: 2 }, shape: 2 },
  /* 3 works      */ { core: { x: 1.3, y: 0.1, scale: 0.55, explode: 1.6, opacity: 0.28, spin: 3 }, shape: 3 },
  /* 4 experience */ { core: { x: -1.3, y: 0, scale: 0.6, explode: 1.2, opacity: 0.3, spin: 4 }, shape: 4 },
  /* 5 stack      */ { core: { x: 0, y: 0, scale: 0.9, explode: 2.4, opacity: 0.18, spin: 5 }, shape: 0 },
  /* 6 building   */ { core: { x: 1.1, y: -0.05, scale: 0.7, explode: 0.6, opacity: 0.4, spin: 6 }, shape: 1 },
  /* 7 faq        */ { core: { x: -1.2, y: 0.05, scale: 0.55, explode: 1.8, opacity: 0.2, spin: 7 }, shape: 2 },
  /* 8 contact    */ { core: { x: 1.05, y: 0, scale: 1.15, explode: 0, opacity: 0.75, spin: 8 }, shape: 0 },
];
