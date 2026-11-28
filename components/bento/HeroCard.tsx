"use client";

import Link from "next/link";
import { ArrowRight, Copy } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { bio } from "@/data/portfolio";
import { SITE, whatsappUrl } from "@/lib/site";
import HeroCoreLoader from "@/components/three/HeroCoreLoader";
import SpotlightCard from "./SpotlightCard";
import { usePortfolio } from "./PortfolioProvider";

interface Social {
  label: string;
  href: string;
  icon: IconType;
}

// Channels without a value in lib/site.ts are skipped.
function socials(): Social[] {
  const wa = whatsappUrl();
  const all: (Social | null)[] = [
    SITE.github.url ? { label: "GitHub", href: SITE.github.url, icon: FaGithub } : null,
    SITE.linkedin.url ? { label: "LinkedIn", href: SITE.linkedin.url, icon: FaLinkedin } : null,
    SITE.instagram.url ? { label: "Instagram", href: SITE.instagram.url, icon: FaInstagram } : null,
    SITE.threads.url ? { label: "Threads", href: SITE.threads.url, icon: FaThreads } : null,
    wa ? { label: "WhatsApp", href: wa, icon: FaWhatsapp } : null,
  ];
  return all.filter((s): s is Social => s !== null);
}

export default function HeroCard() {
  const { copyEmail } = usePortfolio();
  const links = socials();

  return (
    <SpotlightCard as="section" id="about" aria-labelledby="hero-title" className="overflow-hidden p-6 sm:p-8 md:col-span-6 lg:col-span-8">
      {/* Soft glow, and the small 3D core on capable devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-60"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)" }}
      />
      <div className="pointer-events-none absolute bottom-2 right-2 hidden h-56 w-56 md:block lg:h-72 lg:w-72">
        <HeroCoreLoader />
      </div>

      <div className="relative max-w-xl">
        {bio.available && (
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
            <span className="pulse-dot" aria-hidden="true" />
            Available for projects
          </p>
        )}

        <h1 id="hero-title" className="mt-5 text-3xl font-semibold leading-[1.1] sm:text-5xl">
          {bio.headline}
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{bio.summary}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent-solid px-5 text-sm font-medium text-accent-fg transition-transform hover:scale-[1.03] active:scale-95"
          >
            Start a Project <Copy size={15} aria-hidden="true" />
            <span className="sr-only">(copies my email address)</span>
          </button>
          <a
            href="#products"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface-2 px-5 text-sm font-medium transition-colors hover:border-line-hover"
          >
            Browse Products <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
          More about me, my studies and work <ArrowRight size={14} aria-hidden="true" />
        </Link>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social links">
          {links.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-hover hover:text-fg"
              >
                <s.icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
