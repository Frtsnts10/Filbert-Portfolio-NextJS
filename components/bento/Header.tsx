"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Icon, IconButton, SiteNavbar } from "velune-ui";
import { bio } from "@/data/portfolio";
import { SITE } from "@/lib/site";
import { useTheme } from "@/lib/theme";
import { usePortfolio } from "./PortfolioProvider";

export default function Header() {
  const { openPalette, toggleTheme } = usePortfolio();
  const theme = useTheme();
  // Mac shows ⌘K, everything else Ctrl K. Decided after mount so server and client markup match.
  const [mac, setMac] = useState(false);
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  return (
    // Floating frosted-glass bar (Velune's .vl-glass does the blur); cards scroll underneath it.
    <div className="sticky top-3 z-40 mx-auto max-w-7xl px-4">
      <SiteNavbar
        logo={
          <Link href="/" className="font-semibold tracking-tight" aria-label={`${bio.name}, home`}>
            {bio.name}
            <span className="text-accent">.</span>
          </Link>
        }
        links={[
          { href: "/#about", label: "About" },
          { href: "/#projects", label: "Projects" },
        ]}
        linkAs={Link}
        cta={
          <div className="flex flex-wrap items-center gap-2">
            <a href={SITE.akarcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 text-sm">
              Akarcode Studio <Icon name="external" size={13} touch="none" />
            </a>
            <Button variant="glass" size="sm" onClick={openPalette} aria-keyshortcuts="Control+K Meta+K" leftIcon={<Icon name="search" size={15} touch="none" />}>
              <span>Search</span>
              <kbd className="ml-1 font-mono text-[11px]">{mac ? "⌘K" : "Ctrl K"}</kbd>
            </Button>
            <IconButton variant="glass" size="sm" onClick={toggleTheme} label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} touch="none" />
            </IconButton>
          </div>
        }
      />
    </div>
  );
}
