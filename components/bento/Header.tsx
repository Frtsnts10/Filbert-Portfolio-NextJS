"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Icon, IconButton, LinkButton } from "velune-ui";
import { bio } from "@/data/portfolio";
import { SITE } from "@/lib/site";
import { useTheme } from "@/lib/theme";
import { usePortfolio } from "./PortfolioProvider";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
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
            <LinkButton key={l.href} as={Link} href={l.href} variant="ghost" size="sm" aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </LinkButton>
          ))}
          <LinkButton href={SITE.akarcode} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm" rightIcon={<Icon name="external" size={13} touch="none" />}>
            Akarcode Studio
          </LinkButton>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="glass" size="sm" onClick={openPalette} aria-keyshortcuts="Control+K Meta+K" leftIcon={<Icon name="search" size={15} touch="none" />}>
            <span className="sr-only md:not-sr-only">Search</span>
            <kbd className="ml-1 font-mono text-[11px]">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </Button>
          <IconButton variant="glass" size="sm" onClick={toggleTheme} label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={16} touch="none" />
          </IconButton>
        </div>
      </div>
    </header>
  );
}
