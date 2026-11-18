// Mutable scene state shared between GSAP ScrollTrigger (writes) and the R3F frame loop (reads).
// Kept outside React state so scrolling never triggers re-renders.
export const sceneState = {
  progress: 0, // 0..1 over the whole page
  hero: 0, // 0..1 over the first viewport
  pointerX: 0,
  pointerY: 0,
};
