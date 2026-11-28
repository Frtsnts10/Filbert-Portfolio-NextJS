"use client";

import { ReactNode, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, Package, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import { BuyButton, Price } from "@/components/bento/ProductsSection";
import { liveUrl } from "@/components/bento/ProjectsSection";
import type { Product } from "@/data/portfolio";
import { gradientFor, initials, projectTitle } from "@/lib/format";
import type { Project } from "@/lib/projects";

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-5">
      <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">{title}</h3>
      {children}
    </section>
  );
}

function ProjectContent({ project }: { project: Project }) {
  const { caseStudies } = usePortfolio();
  const study = caseStudies[project.name];
  const live = liveUrl(project);
  const tech = study?.stack ?? [project.language, ...project.topics].filter((t): t is string => !!t);

  return (
    <div className="space-y-5">
      <div className="relative h-44 overflow-hidden rounded-xl" style={{ background: gradientFor(project.name) }} aria-hidden="true">
        <span className="absolute bottom-4 left-5 font-mono text-6xl font-semibold text-white/80">{initials(project.name)}</span>
      </div>

      <Section title="Overview">
        <p className="text-[15px] leading-relaxed text-muted">{study?.overview ?? (project.description || "No description available.")}</p>
      </Section>

      {study?.problem && study?.solution && (
        <Section title="Problem → Solution">
          <p className="text-[15px] leading-relaxed">
            <span className="text-muted">Problem. </span>
            {study.problem}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed">
            <span className="text-muted">Solution. </span>
            {study.solution}
          </p>
        </Section>
      )}

      {tech.length > 0 && (
        <Section title="Architecture / Tech stack">
          <ul className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs">
                {t}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {study?.metrics && study.metrics.length > 0 && (
        <Section title="Key metrics">
          <dl className="grid grid-cols-2 gap-3">
            {study.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-line bg-surface-2 p-3">
                <dd className="font-mono text-xl font-medium">{m.value}</dd>
                <dt className="mt-0.5 text-xs text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <div className="flex flex-wrap gap-3 border-t border-line pt-5">
        {live && (
          <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent-solid px-6 font-medium text-accent-fg">
            <ExternalLink size={16} aria-hidden="true" /> Live demo
          </a>
        )}
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl border border-line bg-surface-2 px-6 font-medium hover:border-line-hover">
          <FaGithub size={16} aria-hidden="true" /> GitHub
        </a>
      </div>
    </div>
  );
}

function ProductContent({ product }: { product: Product }) {
  return (
    <div className="space-y-5">
      <div className="relative h-52 overflow-hidden rounded-xl" style={{ background: gradientFor(product.id) }} aria-hidden="true">
        <Package className="absolute bottom-4 right-4 text-white/70" size={56} strokeWidth={1.25} />
        {product.sample && <span className="absolute left-4 top-4 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[11px] text-white">Sample</span>}
      </div>

      {product.sample && (
        <p className="rounded-xl border border-line bg-surface-2 p-3 text-sm text-muted">
          This is a sample listing. Name, price and contents are placeholders and the product is not for sale yet.
        </p>
      )}

      <Section title="Overview">
        <p className="text-[15px] leading-relaxed text-muted">{product.tagline}</p>
      </Section>

      <Section title="What's included">
        <ul className="space-y-2.5">
          {product.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-[15px]">
              <Check size={17} className="mt-0.5 flex-shrink-0 text-emerald" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="License and format">
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted">License</dt>
            <dd className="mt-0.5">{product.license}</dd>
          </div>
          <div>
            <dt className="text-muted">Format</dt>
            <dd className="mt-0.5">{product.format}</dd>
          </div>
        </dl>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <Price product={product} className="[&>span:first-child]:text-2xl" />
        <BuyButton product={product} size="lg" />
      </div>
    </div>
  );
}

function Panel({ title, eyebrow, children, onClose }: { title: string; eyebrow: string; children: ReactNode; onClose: () => void }) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Modal behaviour: lock page scroll, move focus in, keep Tab inside, Escape closes,
  // and give focus back to whatever opened the drawer.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
      <motion.aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-line bg-surface shadow-2xl"
        initial={reduce ? { opacity: 0 } : { x: "100%" }}
        animate={reduce ? { opacity: 1 } : { x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: "100%" }}
        transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 38 }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{eyebrow}</p>
            <h2 id="drawer-title" className="mt-1 text-2xl font-semibold">
              {title}
            </h2>
          </div>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-line-hover hover:text-fg">
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
      </motion.aside>
    </div>
  );
}

export default function DetailDrawer() {
  const { drawer, projects, products, closeDrawer } = usePortfolio();
  const project = drawer?.kind === "project" ? projects.find((p) => p.name === drawer.name) : undefined;
  const product = drawer?.kind === "product" ? products.find((p) => p.id === drawer.id) : undefined;
  const key = project ? `project-${project.name}` : product ? `product-${product.id}` : null;

  return (
    <AnimatePresence>
      {key && project && (
        <Panel key={key} title={projectTitle(project.name)} eyebrow="Case study" onClose={closeDrawer}>
          <ProjectContent project={project} />
        </Panel>
      )}
      {key && product && (
        <Panel key={key} title={product.title} eyebrow={product.category} onClose={closeDrawer}>
          <ProductContent product={product} />
        </Panel>
      )}
    </AnimatePresence>
  );
}
