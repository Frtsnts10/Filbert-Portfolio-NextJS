"use client";

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import { useToast } from "velune-ui";
import { bio } from "@/data/portfolio";
import { projects, type Project } from "@/data/projects";
import { themeStore, useTheme } from "@/lib/theme";
import { uiSound } from "@/lib/uiSound";

interface PortfolioContextValue {
  projects: Project[];
  paletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  copyEmail: () => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  notify: (message: string) => void;
}

const Ctx = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  return v;
}

// Shared UI state for every page: the command palette, toast messages, and the global actions
// (copy email, theme, sound) both the pages and the palette trigger.
export default function PortfolioProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const theme = useTheme();
  const toast = useToast();

  const notify = useCallback((message: string) => toast({ title: message, duration: 2600 }), [toast]);

  const copyEmail = useCallback(() => {
    navigator.clipboard
      .writeText(bio.email)
      .then(() => notify("Email copied to clipboard"))
      .catch(() => notify(`Copy is blocked here. Email: ${bio.email}`));
  }, [notify]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      projects,
      paletteOpen,
      openPalette: () => setPaletteOpen(true),
      closePalette: () => setPaletteOpen(false),
      copyEmail,
      toggleTheme: () => themeStore.set(theme === "dark" ? "light" : "dark"),
      toggleSound: () => {
        const next = !uiSound.isEnabled();
        uiSound.setEnabled(next);
        notify(next ? "UI sounds on" : "UI sounds off");
      },
      notify,
    }),
    [paletteOpen, copyEmail, theme, notify]
  );


  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
