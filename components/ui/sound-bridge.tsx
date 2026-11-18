"use client";

import { useEffect } from "react";
import { uiSound } from "@/lib/uiSound";

// Plays hover/click sounds for any link, button or [data-sound] element via event delegation,
// so individual components don't need to know about audio.
export default function SoundBridge() {
  useEffect(() => {
    const target = (e: Event) => (e.target as Element | null)?.closest?.("a, button, [data-sound]");
    let last: Element | null | undefined = null;
    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = target(e);
      if (el && el !== last) uiSound.play("hover");
      last = el;
    };
    const click = (e: MouseEvent) => {
      if (target(e)) uiSound.play("click");
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click);
    };
  }, []);
  return null;
}
