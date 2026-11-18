"use client";

import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { SITE, whatsappUrl } from "@/lib/site";

const ROLES = [
  "SaaS & Web Platforms",
  "Interactive Web Experiences",
  "Cross-Platform Mobile Apps",
  "Clean, Scalable Architecture",
];

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const startY = window.scrollY;
  const targetY = target.getBoundingClientRect().top + startY;
  animate(startY, targetY, { duration: 0.9, ease: "easeInOut", onUpdate: (v) => window.scrollTo(0, v) });
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const hire = whatsappUrl();

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-6 pt-28 pb-20 sm:px-10 lg:px-16">
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="max-w-2xl pt-40 lg:pt-0">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="badge-terminal inline-block mb-6"
          >
            F-Root · Full-Stack Developer & UI/UX Architect
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-bold leading-[1.02] text-4xl sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.035em" }}
          >
            Crafting <span className="grad-text">High-Performance SaaS</span> &amp; Interactive Web Experiences.
          </motion.h1>

          <p
            className="mt-6 text-base sm:text-lg flex items-center gap-2 min-h-[1.75rem]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)" }}
            aria-live="off"
          >
            <span style={{ color: "var(--text-dim)" }}>&gt;</span>
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {ROLES[roleIndex]}
            </motion.span>
          </p>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Jakarta-based developer building fast, scalable products for businesses and startups, from landing pages
            to full-stack platforms and mobile apps.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-transform hover:scale-[1.03] active:scale-95"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#05060f",
                background: "linear-gradient(120deg, #8b5cf6, #22d3ee)",
              }}
              id="hero-view-work-btn"
            >
              View Projects <ArrowRight size={16} />
            </button>
            {hire ? (
              <a
                href={hire}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 px-6 py-3 !rounded-xl text-sm font-semibold transition-transform hover:scale-[1.03]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}
                id="hero-hire-btn"
              >
                Hire Me
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="glass inline-flex items-center gap-2 px-6 py-3 !rounded-xl text-sm font-semibold cursor-pointer transition-transform hover:scale-[1.03]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}
                id="hero-hire-btn"
              >
                Hire Me
              </button>
            )}
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm transition-colors hover:text-white"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
              id="hero-resume-btn"
            >
              <Download size={15} /> Resume
            </a>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, var(--accent-violet), transparent)" }}
        />
      </div>
    </section>
  );
}
