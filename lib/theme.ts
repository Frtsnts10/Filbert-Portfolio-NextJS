"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const listeners = new Set<() => void>();

// The inline script in app/layout.tsx sets data-theme before first paint; this store just
// mirrors the attribute so React components can react to changes without extra state.
export const themeStore = {
  get(): Theme {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  },
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  },
  set(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
    listeners.forEach((l) => l());
  },
};

export function useTheme(): Theme {
  return useSyncExternalStore(themeStore.subscribe, themeStore.get, () => "dark");
}
