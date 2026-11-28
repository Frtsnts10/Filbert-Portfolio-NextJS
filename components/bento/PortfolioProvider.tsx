"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { bio, caseStudies, CaseStudy, Product, products } from "@/data/portfolio";
import type { Project } from "@/lib/projects";
import { themeStore, useTheme } from "@/lib/theme";
import { uiSound } from "@/lib/uiSound";

export type DrawerTarget = { kind: "project"; name: string } | { kind: "product"; id: string };

interface PortfolioContextValue {
  projects: Project[];
  products: Product[];
  caseStudies: Record<string, CaseStudy>;
  drawer: DrawerTarget | null;
  openProject: (name: string) => void;
  openProduct: (id: string) => void;
  closeDrawer: () => void;
  paletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  copyEmail: () => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  notify: (message: string) => void;
  toast: string | null;
}

const Ctx = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  return v;
}

// Shared UI state for the whole bento page: which drawer is open, the command palette,
// toast messages, and the global actions (copy email, theme, sound) both the page and the
// palette trigger.
export default function PortfolioProvider({ projects, children }: { projects: Project[]; children: ReactNode }) {
  const [drawer, setDrawer] = useState<DrawerTarget | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const theme = useTheme();

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard
      .writeText(bio.email)
      .then(() => notify("Email copied to clipboard"))
      .catch(() => notify(`Copy is blocked here. Email: ${bio.email}`));
  }, [notify]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      projects,
      products,
      caseStudies,
      drawer,
      openProject: (name) => {
        setPaletteOpen(false);
        setDrawer({ kind: "project", name });
      },
      openProduct: (id) => {
        setPaletteOpen(false);
        setDrawer({ kind: "product", id });
      },
      closeDrawer: () => setDrawer(null),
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
      toast,
    }),
    [projects, drawer, paletteOpen, copyEmail, theme, notify, toast]
  );

  // Cmd/Ctrl+K opens the palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
