"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { bio } from "@/data/portfolio";
import { SITE, whatsappUrl } from "@/lib/site";
import SpotlightCard from "./SpotlightCard";
import { usePortfolio } from "./PortfolioProvider";

export default function ContactCard() {
  const { copyEmail } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const wa = whatsappUrl();

  const onCopy = () => {
    copyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const links = [
    wa ? { label: "WhatsApp", href: wa, icon: FaWhatsapp } : null,
    SITE.linkedin.url ? { label: "LinkedIn", href: SITE.linkedin.url, icon: FaLinkedin } : null,
    SITE.github.url ? { label: "GitHub", href: SITE.github.url, icon: FaGithub } : null,
  ].filter((l): l is NonNullable<typeof l> => l !== null);

  return (
    <SpotlightCard as="section" id="contact" aria-labelledby="contact-title" className="flex flex-col gap-8 p-6 sm:p-10 md:col-span-6 lg:col-span-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        <h2 id="contact-title" className="text-3xl font-semibold sm:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">Tell me what you want to build. I reply to every message.</p>
        <p className="mt-6 break-all font-mono text-lg sm:text-xl">{bio.email}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent-solid px-6 font-medium text-accent-fg transition-transform hover:scale-[1.03] active:scale-95"
        >
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? "Copied" : "Copy email"}
        </button>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.label}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted transition-colors hover:border-line-hover hover:text-fg"
          >
            <l.icon size={19} aria-hidden="true" />
          </a>
        ))}
      </div>
    </SpotlightCard>
  );
}
