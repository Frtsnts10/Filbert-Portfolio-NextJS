"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { bio } from "@/data/portfolio";
import { SITE, whatsappUrl } from "@/lib/site";
import { Button, Card, Icon, IconLinkButton } from "velune-ui";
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
    wa ? { label: "WhatsApp", href: wa, icon: <FaWhatsapp size={19} aria-hidden="true" /> } : null,
    SITE.linkedin.url ? { label: "LinkedIn", href: SITE.linkedin.url, icon: <FaLinkedin size={19} aria-hidden="true" /> } : null,
    SITE.github.url ? { label: "GitHub", href: SITE.github.url, icon: <FaGithub size={19} aria-hidden="true" /> } : null,
  ].filter((l): l is NonNullable<typeof l> => l !== null);

  return (
    <Card role="region" id="contact" aria-labelledby="contact-title" size="lg" className="flex flex-col gap-8 md:col-span-6 lg:col-span-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        <h2 id="contact-title" className="text-3xl font-semibold sm:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">Tell me what you want to build. I reply to every message.</p>
        <p className="mt-6 break-all font-mono text-lg sm:text-xl">{bio.email}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" size="lg" onClick={onCopy} leftIcon={<Icon name={copied ? "check" : "copy"} size={16} touch="none" />}>
          {copied ? "Copied" : "Copy email"}
        </Button>
        {links.map((l) => (
          <IconLinkButton key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" label={l.label} variant="glass" size="lg">
            {l.icon}
          </IconLinkButton>
        ))}
      </div>
    </Card>
  );
}
