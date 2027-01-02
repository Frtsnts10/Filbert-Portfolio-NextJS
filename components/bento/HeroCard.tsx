"use client";

import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import type { ReactNode } from "react";
import { bio } from "@/data/portfolio";
import { SITE, whatsappUrl } from "@/lib/site";
import HeroCoreLoader from "@/components/three/HeroCoreLoader";
import { Badge, Button, Card, Icon, IconLinkButton, LinkButton } from "velune-ui";
import { usePortfolio } from "./PortfolioProvider";

interface Social {
  label: string;
  href: string;
  icon: ReactNode;
}

// Channels without a value in lib/site.ts are skipped.
function socials(): Social[] {
  const wa = whatsappUrl();
  const all: (Social | null)[] = [
    SITE.github.url ? { label: "GitHub", href: SITE.github.url, icon: <FaGithub size={18} aria-hidden="true" /> } : null,
    SITE.linkedin.url ? { label: "LinkedIn", href: SITE.linkedin.url, icon: <FaLinkedin size={18} aria-hidden="true" /> } : null,
    SITE.instagram.url ? { label: "Instagram", href: SITE.instagram.url, icon: <FaInstagram size={18} aria-hidden="true" /> } : null,
    SITE.threads.url ? { label: "Threads", href: SITE.threads.url, icon: <FaThreads size={18} aria-hidden="true" /> } : null,
    wa ? { label: "WhatsApp", href: wa, icon: <FaWhatsapp size={18} aria-hidden="true" /> } : null,
  ];
  return all.filter((s): s is Social => s !== null);
}

export default function HeroCard() {
  const { copyEmail } = usePortfolio();
  const links = socials();

  return (
    <Card role="region" aria-labelledby="hero-title" size="lg" className="relative overflow-hidden md:col-span-6 lg:col-span-8">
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
          <Badge variant="outline" mono>
            <span className="pulse-dot mr-2 inline-block align-middle" aria-hidden="true" />
            Available for projects
          </Badge>
        )}

        <h1 id="hero-title" className="mt-5 text-3xl font-semibold leading-[1.1] sm:text-5xl">
          {bio.headline}
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{bio.summary}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button variant="primary" size="lg" onClick={copyEmail} rightIcon={<Icon name="copy" size={15} touch="none" />}>
            Start a Project
            <span className="sr-only">(copies my email address)</span>
          </Button>
          <LinkButton href="#projects" variant="glass" size="lg" rightIcon={<Icon name="right" size={15} touch="none" />}>
            View Projects
          </LinkButton>
        </div>

        <LinkButton href="#about" variant="ghost" size="sm" className="mt-5" rightIcon={<Icon name="right" size={14} touch="none" />}>
          More about me, my studies and work
        </LinkButton>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social links">
          {links.map((s) => (
            <li key={s.label}>
              <IconLinkButton href={s.href} target="_blank" rel="noopener noreferrer" label={s.label} variant="glass">
                {s.icon}
              </IconLinkButton>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
