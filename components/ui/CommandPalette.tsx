"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import { projectTitle } from "@/lib/format";
import { SITE } from "@/lib/site";
import { useTheme } from "@/lib/theme";

interface Item {
  id: string;
  group: "Navigate" | "Projects" | "Products" | "Actions";
  label: string;
  hint?: string;
  run: () => void;
}

const GROUPS: Item["group"][] = ["Navigate", "Projects", "Products", "Actions"];
const LIST_ID = "palette-list";

export default function CommandPalette() {
  const { paletteOpen, closePalette, projects, products, openProject, openProduct, copyEmail, toggleTheme, toggleSound } = usePortfolio();
  const theme = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => {
      closePalette();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Wait a frame so the dialog is gone before scrolling; on other pages, jump to the homepage section.
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        else router.push(`/#${id}`);
      });
    };
    const open = (url: string) => () => {
      closePalette();
      window.open(url, "_blank", "noopener,noreferrer");
    };
    const act = (fn: () => void) => () => {
      closePalette();
      fn();
    };
    return [
      { id: "nav-projects", group: "Navigate", label: "Go to Projects", run: go("projects") },
      { id: "nav-products", group: "Navigate", label: "Go to Products", run: go("products") },
      { id: "nav-all-projects", group: "Navigate", label: "Browse all projects", run: () => { closePalette(); router.push("/projects"); } },
      { id: "nav-about", group: "Navigate", label: "Go to About page", run: () => { closePalette(); router.push("/about"); } },
      { id: "nav-contact", group: "Navigate", label: "Go to Contact", run: go("contact") },
      ...projects.map<Item>((p) => ({ id: `project-${p.name}`, group: "Projects", label: projectTitle(p.name), hint: p.language ?? undefined, run: () => openProject(p.name) })),
      ...products.map<Item>((p) => ({ id: `product-${p.id}`, group: "Products", label: p.title, hint: p.sample ? "Sample" : p.price, run: () => openProduct(p.id) })),
      { id: "act-email", group: "Actions", label: "Copy email address", hint: SITE.email, run: act(copyEmail) },
      { id: "act-theme", group: "Actions", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", run: act(toggleTheme) },
      { id: "act-sound", group: "Actions", label: "Toggle UI sounds", run: act(toggleSound) },
      { id: "act-github", group: "Actions", label: "Open GitHub", hint: SITE.github.handle, run: open(SITE.github.url) },
      ...(SITE.linkedin.url ? [{ id: "act-linkedin", group: "Actions" as const, label: "Open LinkedIn", run: open(SITE.linkedin.url) }] : []),
    ];
  }, [projects, products, theme, router, closePalette, openProject, openProduct, copyEmail, toggleTheme, toggleSound]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  // Reset when opened; remember the opener so focus returns to it on close.
  useEffect(() => {
    if (!paletteOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [paletteOpen]);

  const active = Math.min(index, Math.max(0, filtered.length - 1));

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, filtered]);

  if (!paletteOpen) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex(filtered.length ? (active + 1) % filtered.length : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex(filtered.length ? (active - 1 + filtered.length) % filtered.length : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the search box; arrows move the selection
    }
  };

  let flat = -1;
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closePalette} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-label="Command palette" className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-hover bg-surface shadow-2xl">
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls={LIST_ID}
          aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
          aria-label="Search projects, products and actions"
          placeholder="Search projects, products, actions…"
          className="h-14 w-full border-b border-line bg-transparent px-5 text-base outline-none placeholder:text-muted"
        />
        <ul ref={list} id={LIST_ID} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li role="presentation" className="px-3 py-8 text-center text-sm text-muted">
              No results for “{query}”
            </li>
          )}
          {GROUPS.map((g) => {
            const group = filtered.filter((i) => i.group === g);
            if (group.length === 0) return null;
            return (
              <li key={g} role="presentation">
                <p className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{g}</p>
                <ul role="presentation">
                  {group.map((item) => {
                    flat += 1;
                    const i = flat;
                    return (
                      <li
                        key={item.id}
                        id={`palette-${item.id}`}
                        data-index={i}
                        role="option"
                        aria-selected={i === active}
                        onMouseMove={() => setIndex(i)}
                        onClick={item.run}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm ${i === active ? "bg-accent-solid text-accent-fg" : ""}`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.hint && <span className={`truncate font-mono text-xs ${i === active ? "opacity-80" : "text-muted"}`}>{item.hint}</span>}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-line px-4 py-2 font-mono text-[11px] text-muted">↑↓ navigate · Enter select · Esc close</p>
      </div>
    </div>
  );
}
