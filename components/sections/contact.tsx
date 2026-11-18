"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import TerminalWindow from "../ui/terminal-window";
import { SITE, whatsappUrl } from "@/lib/site";

interface Channel {
  id: string;
  name: string;
  command: string;
  description: string;
  href: string;
  icon: IconType | typeof Mail;
  color: string;
}

// Channels without a value in lib/site.ts are skipped.
function getChannels(): Channel[] {
  const wa = whatsappUrl();
  const list: (Channel | null)[] = [
    wa ? {
      id: "whatsapp",
      name: "WhatsApp",
      command: "open whatsapp --chat",
      description: "Fastest way to start a project chat",
      href: wa,
      icon: FaWhatsapp,
      color: "#25d366",
    } : null,
    SITE.email ? {
      id: "email",
      name: "Email",
      command: `mailto ${SITE.email}`,
      description: "Detailed briefs and proposals",
      href: `mailto:${SITE.email}`,
      icon: Mail,
      color: "#f0abfc",
    } : null,
    SITE.linkedin.url ? {
      id: "linkedin",
      name: "LinkedIn",
      command: `open linkedin.com/in/${SITE.linkedin.handle}`,
      description: "Professional profile",
      href: SITE.linkedin.url,
      icon: FaLinkedin,
      color: "#22d3ee",
    } : null,
    SITE.github.url ? {
      id: "github",
      name: "GitHub",
      command: `open github.com/${SITE.github.handle}`,
      description: "Open source work and code",
      href: SITE.github.url,
      icon: FaGithub,
      color: "#eaf0ff",
    } : null,
  ];
  return list.filter((c): c is Channel => !!c);
}

export default function Contact() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const channels = getChannels();

  return (
    <>
      <section id="contact" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 sm:px-10 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="badge-terminal mb-3 inline-block">contact</span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
          >
            Let&apos;s build <span className="grad-text">something.</span>
          </h2>
          <p className="mt-3 text-sm max-w-md mx-auto" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
            Have a project in mind? Tell me what you need and I&apos;ll get back to you.
          </p>
        </motion.div>

        <div className="w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TerminalWindow title="~/f-root/contact — new-project">
              <div className="p-5 sm:p-8" style={{ fontFamily: "var(--font-mono)" }}>
                <div className="mb-6 space-y-1.5 text-xs" style={{ color: "var(--text-dim)" }}>
                  <div># Choose how you&apos;d like to connect</div>
                  <div># All channels are monitored regularly</div>
                </div>

                <div className="space-y-3">
                  {channels.map((c, i) => {
                    const Icon = c.icon;
                    const hovered = hoveredId === c.id;
                    return (
                      <motion.a
                        key={c.id}
                        href={c.href}
                        target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ x: 4 }}
                        onHoverStart={() => setHoveredId(c.id)}
                        onHoverEnd={() => setHoveredId(null)}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-200"
                        style={{
                          background: hovered ? `${c.color}12` : "rgba(255,255,255,0.02)",
                          border: `1px solid ${hovered ? c.color + "40" : "rgba(255,255,255,0.06)"}`,
                        }}
                        aria-label={`Connect via ${c.name}`}
                      >
                        <span className="text-xs flex-shrink-0" style={{ color: hovered ? "var(--accent-violet)" : "var(--text-dim)" }}>
                          $
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[11px] sm:text-xs mb-0.5 truncate" style={{ color: hovered ? "#fff" : "var(--text-muted)" }}>
                            {c.command}
                          </div>
                          <div className="text-[10px] sm:text-xs" style={{ color: "var(--text-dim)" }}>
                            # {c.description}
                          </div>
                        </div>
                        <Icon size={18} style={{ color: hovered ? c.color : "var(--text-dim)", flexShrink: 0, transition: "color 0.2s" }} />
                        <ExternalLink size={12} style={{ color: hovered ? c.color : "transparent", flexShrink: 0, transition: "color 0.2s" }} />
                      </motion.a>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 mt-6 pt-4" style={{ borderTop: "1px solid var(--border-dim)" }}>
                  <span className="text-xs" style={{ color: "var(--accent-violet)" }}>
                    f-root@dev:~$
                  </span>
                  <span className="cursor-blink" aria-hidden="true" />
                </div>
              </div>
            </TerminalWindow>
          </motion.div>
        </div>
      </section>

      <footer className="relative w-full py-8 px-6" style={{ borderTop: "1px solid var(--border-dim)" }}>
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
          <div>
            <span style={{ color: "var(--accent-violet)" }}>f-root@dev</span>:~$ © {new Date().getFullYear()} F-Root
          </div>
          <div>
            Built with <span style={{ color: "#22d3ee" }}>Next.js</span> · <span style={{ color: "#8b5cf6" }}>Three.js</span> ·{" "}
            <span style={{ color: "#f0abfc" }}>GSAP</span>
          </div>
        </div>
      </footer>
    </>
  );
}
