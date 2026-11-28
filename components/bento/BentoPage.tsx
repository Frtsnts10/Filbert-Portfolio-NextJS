import type { Project } from "@/lib/projects";
import CommandPalette from "@/components/ui/CommandPalette";
import DetailDrawer from "@/components/ui/DetailDrawer";
import Toast from "@/components/ui/Toast";
import { bio } from "@/data/portfolio";
import ActivityCard from "./ActivityCard";
import ContactCard from "./ContactCard";
import Header from "./Header";
import HeroCard from "./HeroCard";
import PortfolioProvider from "./PortfolioProvider";
import ProductsSection from "./ProductsSection";
import ProjectsSection from "./ProjectsSection";
import StackCard from "./StackCard";
import StatsCard from "./StatsCard";

export default function BentoPage({ projects }: { projects: Project[] }) {
  return (
    <PortfolioProvider projects={projects}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-accent-fg">
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main" className="mx-auto max-w-7xl px-4 pb-10 pt-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          <HeroCard />
          <StatsCard />
          <ProductsSection />
          <ProjectsSection />
          <StackCard />
          <ActivityCard />
          <ContactCard />
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {bio.name} · {bio.location}
          </p>
          <p>Built with Next.js, Tailwind CSS and Framer Motion</p>
        </footer>
      </main>
      <DetailDrawer />
      <CommandPalette />
      <Toast />
    </PortfolioProvider>
  );
}
