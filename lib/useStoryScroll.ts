"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneState } from "./sceneState";

export interface StoryContext {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  root: HTMLElement;
  /** Wide screen with motion allowed: pin and scrub. */
  desktop: boolean;
  /** Prefers reduced motion: no pin, no scrub, no movement. */
  reduced: boolean;
}

// Runs `setup` inside a gsap.matchMedia context scoped to `ref`, so every tween and trigger it
// creates is reverted automatically when the breakpoint changes or the component unmounts.
export function useStory(ref: RefObject<HTMLElement | null>, setup: (c: StoryContext) => void) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { desktop, reduced } = ctx.conditions as { desktop: boolean; reduced: boolean };
        setup({ gsap, ScrollTrigger, root, desktop: !!desktop, reduced: !!reduced });
      },
      root
    );
    return () => mm.revert();
    // setup closes over refs only; it must run once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// Marks which chapter's 3D pose is active while the section is on screen.
export function useChapterScene(ref: RefObject<HTMLElement | null>, index: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 60%",
      end: "bottom 60%",
      onToggle: (self) => {
        if (self.isActive) sceneState.scene = index;
      },
    });
    return () => st.kill();
  }, [ref, index]);
}
