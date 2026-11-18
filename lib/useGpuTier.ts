"use client";

import { useEffect, useState } from "react";

export type GpuTier = "off" | "low" | "high";

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// "off" renders no canvas at all (reduced motion / no WebGL), "low" is phones and weak
// devices, "high" is everything else. Returns null until the client has measured.
export function useGpuTier(): GpuTier | null {
  const [tier, setTier] = useState<GpuTier | null>(null);

  useEffect(() => {
    let next: GpuTier = "high";
    const nav = navigator as Navigator & { deviceMemory?: number };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) next = "off";
    else if (
      matchMedia("(pointer: coarse)").matches ||
      (nav.hardwareConcurrency ?? 8) <= 4 ||
      (nav.deviceMemory ?? 8) <= 4
    )
      next = "low";
    setTier(next);
  }, []);

  return tier;
}
