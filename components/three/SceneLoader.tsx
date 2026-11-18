"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useGpuTier } from "@/lib/useGpuTier";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

// The CSS gradient is always painted (it is also the no-WebGL / reduced-motion fallback).
// The heavy WebGL bundle loads only after the page is idle so text and LCP aren't delayed.
export default function SceneLoader() {
  const tier = useGpuTier();
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const start = () => setIdle(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 400);
  }, []);

  return (
    <>
      <div className="scene-fallback" aria-hidden="true" />
      {idle && tier && tier !== "off" && <Scene tier={tier} />}
      <div className="scene-vignette" aria-hidden="true" />
    </>
  );
}
