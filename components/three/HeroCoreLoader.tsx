"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useGpuTier } from "@/lib/useGpuTier";

const MiniCore = dynamic(() => import("./MiniCore"), { ssr: false });

// Loads the small 3D core only on capable devices and only once the page is idle.
// Without WebGL, or with reduced motion, the CSS glow behind it is all that shows.
export default function HeroCoreLoader() {
  const tier = useGpuTier();
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const start = () => setIdle(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 400);
  }, []);

  if (!idle || !tier || tier === "off") return null;
  return <MiniCore detail={tier === "high" ? 1 : 0} />;
}
