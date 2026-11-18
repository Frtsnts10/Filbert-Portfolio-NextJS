"use client";

import { ReactNode, useRef } from "react";
import { useChapterScene } from "@/lib/useStoryScroll";

interface ChapterProps {
  id: string;
  scene: number;
  className?: string;
  children: ReactNode;
}

// A full section that tells the 3D scene which pose to take while it is on screen.
export default function Chapter({ id, scene, className = "", children }: ChapterProps) {
  const ref = useRef<HTMLElement>(null);
  useChapterScene(ref, scene);
  return (
    <section id={id} data-scene={scene} ref={ref} className={`relative ${className}`}>
      {children}
    </section>
  );
}
