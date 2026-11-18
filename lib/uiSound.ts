"use client";

// Tiny synthesized UI sounds (Web Audio, no asset files). Off by default; the visitor opts in
// with the navbar toggle. The AudioContext is created lazily from a user gesture.
const KEY = "f-root:sound";

type Listener = () => void;
const listeners = new Set<Listener>();
let enabled = false;
let ctx: AudioContext | null = null;

try {
  enabled = localStorage.getItem(KEY) === "on";
} catch {
  /* storage unavailable: stay off */
}

function emit() {
  listeners.forEach((l) => l());
}

export const uiSound = {
  subscribe(l: Listener) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  isEnabled: () => enabled,
  setEnabled(on: boolean) {
    enabled = on;
    try {
      localStorage.setItem(KEY, on ? "on" : "off");
    } catch {
      /* ignore */
    }
    if (on) {
      this.play("on");
    }
    emit();
  },
  play(kind: "hover" | "click" | "on") {
    if (!enabled) return;
    try {
      ctx ??= new AudioContext();
      if (ctx.state === "suspended") void ctx.resume();
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const [f0, f1, dur, vol] =
        kind === "hover" ? [880, 1320, 0.07, 0.025] : kind === "click" ? [420, 160, 0.12, 0.05] : [520, 1040, 0.2, 0.05];
      osc.type = kind === "click" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch {
      /* audio blocked: ignore */
    }
  },
};
