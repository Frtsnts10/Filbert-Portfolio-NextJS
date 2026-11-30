import type { ReactNode } from "react";
import CommandPalette from "@/components/ui/CommandPalette";
import Toast from "@/components/ui/Toast";
import { bio } from "@/data/portfolio";
import { SITE } from "@/lib/site";
import Header from "./Header";
import PortfolioProvider from "./PortfolioProvider";

// Everything the Bento pages share: provider (palette, toast), header, footer.
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <PortfolioProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-accent-fg">
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main" className="mx-auto max-w-7xl px-4 pb-10 pt-6">
        {children}
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {bio.name} · {bio.location}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>Built with Next.js, Tailwind CSS and Framer Motion</span>
            <a href={SITE.akarcode} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
              Akarcode Studio ↗
            </a>
          </p>
        </footer>
      </main>
      <CommandPalette />
      <Toast />
    </PortfolioProvider>
  );
}
