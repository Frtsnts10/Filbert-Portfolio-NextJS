import type { ReactNode } from "react";
import { Footer, Icon } from "velune-ui";
import CommandPalette from "@/components/ui/CommandPalette";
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
        <Footer
          className="mt-10"
          copyright={
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} {bio.name} · {bio.location} · Built with Next.js, Tailwind CSS and Velune UI
            </span>
          }
          links={[{ href: SITE.akarcode, label: (
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  Akarcode Studio <Icon name="external" size={12} touch="none" />
                </span>
              ) }]}
        />
      </main>
      <CommandPalette />
    </PortfolioProvider>
  );
}
