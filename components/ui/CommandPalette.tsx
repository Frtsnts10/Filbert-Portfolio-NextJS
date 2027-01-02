"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { CommandPalette as VeluneCommandPalette, type Command } from "velune-ui";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import { SITE } from "@/lib/site";
import { useTheme } from "@/lib/theme";

// Ctrl/Cmd+K is handled by Velune's palette itself (it calls onOpen). It closes itself before onSelect runs.
export default function CommandPalette() {
  const { paletteOpen, openPalette, closePalette, projects, copyEmail, toggleTheme, toggleSound } = usePortfolio();
  const theme = useTheme();
  const router = useRouter();

  const items = useMemo<Command[]>(() => {
    const go = (id: string) => () => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Wait a frame so the dialog is gone before scrolling; on other pages, jump to the homepage section.
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        else router.push(`/#${id}`);
      });
    };
    const open = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      { label: "Go to About", icon: "user", onSelect: go("about") },
      { label: "Go to Projects", icon: "folder", onSelect: go("projects") },
      { label: "Go to Contact", icon: "mail", onSelect: go("contact") },
      ...projects.map<Command>((p) => ({ label: p.title, hint: p.category, icon: "code", onSelect: () => router.push(`/projects/${p.slug}`) })),
      { label: "Copy email address", hint: SITE.email, icon: "copy", onSelect: copyEmail },
      { label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", icon: theme === "dark" ? "sun" : "moon", onSelect: toggleTheme },
      { label: "Toggle UI sounds", icon: "volume", onSelect: toggleSound },
      { label: "Visit Akarcode Studio", hint: "Products & services", icon: "external", onSelect: open(SITE.akarcode) },
      { label: "Open GitHub", hint: SITE.github.handle, icon: "github", onSelect: open(SITE.github.url) },
      ...(SITE.linkedin.url ? [{ label: "Open LinkedIn", icon: "link", onSelect: open(SITE.linkedin.url) } as Command] : []),
    ];
  }, [projects, theme, router, copyEmail, toggleTheme, toggleSound]);

  return (
    <VeluneCommandPalette
      open={paletteOpen}
      onOpen={openPalette}
      onClose={closePalette}
      items={items}
      label="Command palette"
      placeholder="Search projects, actions…"
      emptyText="No results"
    />
  );
}
