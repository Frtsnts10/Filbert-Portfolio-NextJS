"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneState } from "./sceneState";

// Smoothly mirrors page scroll (and the pointer) into `sceneState` with GSAP.
export function useScrollScene() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(sceneState, {
        progress: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      gsap.to(sceneState, {
        hero: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: () => `+=${window.innerHeight}`, scrub: 0.6 },
      });
    });

    const onMove = (e: PointerEvent) => {
      gsap.to(sceneState, {
        pointerX: (e.clientX / window.innerWidth) * 2 - 1,
        pointerY: -((e.clientY / window.innerHeight) * 2 - 1),
        duration: 0.8,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // Sections above/below the fold load late; recompute trigger positions.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);
}
