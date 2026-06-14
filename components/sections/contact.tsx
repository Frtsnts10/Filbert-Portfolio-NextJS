"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import TerminalWindow from "../ui/terminal-window";
import { trackClick } from "@/components/ui/tracker";

export const DEFAULT_SOCIALS = [
  {
    id: "github",
    name: "GitHub",
    handle: "Frtsnts10",
    command: "open github.com/Frtsnts10",
    href: "https://github.com/Frtsnts10",
    icon: FaGithub,
    color: "#e8f4f8",
    hoverColor: "#ffffff",
    description: "My open source projects",
  },
  {
    id: "email",
    name: "Email",
    handle: "filbert10.work@gmail.com",
    command: "mailto filbert10.work@gmail.com",
    href: "mailto:filbert10.work@gmail.com",
    icon: Mail,
    color: "#ff6b6b",
    hoverColor: "#ff5555",
    description: "Direct line for opportunities",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "/in/filbert",
    command: "open linkedin.com/in/filbert",
    href: "https://linkedin.com",
    icon: FaLinkedin,
    color: "#00d4ff",
    hoverColor: "#00b8d9",
    description: "Professional network",
  },
];

 
export default function Contact({ data }: { data?: any }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  const activeSocials = data?.socials?.length > 0 ? data.socials : DEFAULT_SOCIALS;

  const getIcon = (name: string) => {
    if (name.toLowerCase().includes("github")) return FaGithub;
    if (name.toLowerCase().includes("linkedin")) return FaLinkedin;
    return Mail;
  };

  useEffect(() => {
     
    setHasMounted(true);
  }, []);

  return (
    <>
      <section
        id="contact"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden"
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(0,212,255,0.05) 0%, transparent 70%)",
          }}
        />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span
            className="badge-terminal mb-3 inline-block"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {data?.badge || "06 / contact"}
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "var(--text-primary)" }}>{data?.titleStart || "Get In "}</span>
            <span
              style={{
                background: "linear-gradient(135deg, #00ff88, #00d4ff)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {data?.titleHighlight || "Touch."}
            </span>
          </h2>
          <p
            className="mt-3 text-sm max-w-sm mx-auto"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
          >
            {data?.description || "I'm always open to interesting projects and collaborations."}
          </p>
        </motion.div>

        <div className="w-full max-w-2xl">
          {/* Terminal contact window */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TerminalWindow title={data?.terminalTitle || "~/filbert/contact — reach-out"}>
              <div className="p-5 sm:p-8" style={{ fontFamily: "var(--font-mono)" }}>
                {/* Intro lines */}
                <div className="mb-6 space-y-1.5">
                  <div className="text-xs" style={{ color: "var(--text-dim)" }}>
                    # {data?.terminalLine1 || "Choose how you'd like to connect"}
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-dim)" }}>
                    # {data?.terminalLine2 || "All channels are monitored regularly"}
                  </div>
                </div>

                {/* Social links as terminal commands */}
                <div className="space-y-3">
                  {activeSocials.map((social: any, i: number) => {
                    const Icon = social.icon || getIcon(social.name);
                    const socialId = social.id || social.name;
                    const isHovered = hoveredId === socialId;
                    return (
                      <motion.a
                        key={socialId}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ x: 4 }}
                        onHoverStart={() => setHoveredId(socialId)}
                        onHoverEnd={() => setHoveredId(null)}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-200 cursor-pointer group"
                        style={{
                          background: isHovered
                            ? `${social.color}10`
                            : "rgba(255,255,255,0.02)",
                          border: `1px solid ${isHovered ? social.color + "35" : "rgba(255,255,255,0.05)"}`,
                        }}
                        aria-label={`Connect via ${social.name}`}
                      >
                        {/* Prompt */}
                        <span
                          className="text-xs flex-shrink-0"
                          style={{ color: isHovered ? "var(--accent-green)" : "var(--text-dim)" }}
                        >
                          $
                        </span>

                        {/* Command */}
                        <div className="flex-1 min-w-0">
                          <div
                            className="text-[10px] sm:text-xs mb-0.5 truncate"
                            style={{ color: isHovered ? social.hoverColor : "var(--text-muted)" }}
                          >
                            {social.command}
                          </div>
                          <div
                            className="text-[10px] sm:text-xs"
                            style={{ color: "var(--text-dim)" }}
                          >
                            # {social.description}
                          </div>
                        </div>

                        {/* Icon */}
                        <Icon
                          size={18}
                          style={{
                            color: isHovered ? social.color : "var(--text-dim)",
                            flexShrink: 0,
                            transition: "color 0.2s",
                          }}
                        />

                        {/* Arrow */}
                        <ExternalLink
                          size={12}
                          style={{
                            color: isHovered ? social.color : "transparent",
                            flexShrink: 0,
                            transition: "color 0.2s",
                          }}
                        />
                      </motion.a>
                    );
                  })}
                </div>

                {/* Prompt at the end */}
                <div className="flex items-center gap-2 mt-6 pt-4" style={{ borderTop: "1px solid rgba(0,255,136,0.06)" }}>
                  <span className="text-xs" style={{ color: "var(--accent-green)" }}>
                    filbert@dev:~$
                  </span>
                  <span className="cursor-blink" aria-hidden="true" />
                </div>
              </div>
            </TerminalWindow>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="w-full py-8 px-4"
        style={{ borderTop: "1px solid rgba(0,255,136,0.06)" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4"
        >
          <div
            className="text-xs"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
          >
            <span style={{ color: "var(--accent-green)" }}>filbert@dev</span>
            :~$ echo &quot;© {hasMounted ? new Date().getFullYear() : 2025} — crafted with Next.js &amp; ♥&quot;
          </div>
          <div
            className="text-xs flex items-center gap-2"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
          >
            Built with{" "}
            <span style={{ color: "#00d4ff" }}>Next.js</span>
            {" "}·{" "}
            <span style={{ color: "#00ff88" }}>Tailwind</span>
            {" "}·{" "}
            <span style={{ color: "#0055ff" }}>Framer Motion</span>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
