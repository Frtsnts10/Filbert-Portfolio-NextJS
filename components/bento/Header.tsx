"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
import { bio } from "@/data/portfolio";
import { SITE } from "@/lib/site";
import { useTheme } from "@/lib/theme";
import { usePortfolio } from "./PortfolioProvider";

const LINKS = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
];

export default function Header() {
  const { openPalette, toggleTheme } = usePortfolio();
  const theme = useTheme();
  const pathname = usePathname();
  // Mac shows ⌘K, everything else Ctrl K. Decided after mount so server and client markup match.
  const [mac, setMac] = useState(false);
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4">
        <Link href="/" className="font-semibold tracking-tight" aria-label={`${bio.name}, home`}>
          {bio.name}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-surface hover:text-fg ${pathname === l.href ? "bg-surface text-fg" : "text-muted"}`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={SITE.akarcode}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-1.5 text-sm text-muted/80 transition-colors hover:bg-surface hover:text-fg"
          >
            Akarcode Studio ↗
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-keyshortcuts="Control+K Meta+K"
            className="flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted transition-colors hover:border-line-hover hover:text-fg"
          >
            <Search size={15} aria-hidden="true" />
            <span className="sr-only md:not-sr-only">Search</span>
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px]">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-hover hover:text-fg"
          >
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
