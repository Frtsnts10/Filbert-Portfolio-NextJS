// Mutable scene state shared between GSAP ScrollTrigger (writes) and the R3F frame loop (reads).
// Kept outside React state so scrolling never triggers re-renders.
export interface CorePose {
  x: number; // in units of "wide screen" offset; mirrored/zeroed on narrow screens by the scene
  y: number;
  scale: number;
  explode: number; // 0 assembled .. 3 fully apart
  opacity: number;
  spin: number;
}

export const sceneState = {
  progress: 0, // 0..1 over the whole page
  pointerX: 0,
  pointerY: 0,
  scene: 0, // active chapter index
  local: 0, // 0..1 progress inside the active pinned chapter (e.g. Services)
  shape: 0, // smoothed particle shape (0..4), eased towards the preset
  core: { x: 3.6, y: 0.1, scale: 1, explode: 1.4, opacity: 1, spin: 0 } as CorePose, // smoothed, written by the frame loop
};
