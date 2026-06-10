"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { animate, motion, AnimatePresence } from "framer-motion";
import TerminalWindow from "../ui/terminal-window";
import { trackClick } from "@/components/ui/tracker";

export const DEFAULT_ROLES: string[] = [
  "Web Developer",
  "Next.js Enthusiast",
  "UI/UX Builder",
  "Full-Stack Engineer",
  "Tailwind Stylist",
];

const TYPING_SPEED = 60;
const ERASING_SPEED = 35;
const PAUSE_DELAY = 2200;

const bootSequence = [
  "[ OK ] Loaded system.portfolio",
  "[ OK ] Started developer.service",
  "[ OK ] Mounting skills...",
  "[ OK ] All systems operational",
  "─────────────────────────────────",
  "  Welcome to Filbert's Portfolio  ",
  "─────────────────────────────────",
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Hero({ data }: { data?: any }) {
  const activeRoles = data?.roles?.length > 0 ? data.roles : DEFAULT_ROLES;
  const activeBio = data?.bio || "Jakarta-based developer crafting beautiful, interactive web experiences. Passionate about clean code, stunning design, and solving real-world problems.";

  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [hasMounted, setHasMounted] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mount sequence
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasMounted(true);
    let cancelled = false;
    const runBoot = async () => {
      for (let i = 0; i < bootSequence.length; i++) {
        await new Promise((r) => setTimeout(r, 220));
        if (!cancelled) setBootLines((prev) => [...prev, bootSequence[i]]);
      }
    };
    runBoot();
    return () => { cancelled = true; };
  }, []);

  // Typing animation
  useEffect(() => {
    const currentRole = activeRoles[roleIndex];

    if (phase === "typing") {
      if (displayText.length < currentRole.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, TYPING_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("pausing"), PAUSE_DELAY);
      }
    } else if (phase === "pausing") {
      timeoutRef.current = setTimeout(() => setPhase("erasing"), 400);
    } else if (phase === "erasing") {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, ERASING_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % activeRoles.length);
          setPhase("typing");
        }, 0);
      }
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayText, phase, roleIndex, activeRoles]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const targetY = target.getBoundingClientRect().top + window.scrollY;
    const startY = window.scrollY;
    animate(startY, targetY, {
      duration: 0.9,
      ease: "easeInOut",
      onUpdate: (latest) => window.scrollTo(0, latest),
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 sm:py-32 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,255,136,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Floating particles (Client-only) */}
      {hasMounted && [...Array(12)].map((_, i) => (
        <span
          key={i}
          className="particle"
          aria-hidden="true"
          style={{
            left: `${8 + i * 8}%`,
            top: `${15 + ((i * 17) % 70)}%`,
            "--dur": `${4 + (i % 4)}s`,
            animationDelay: `${i * 0.5}s`,
          } as React.CSSProperties}
        />
      ))}

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <TerminalWindow title="~/filbert — zsh — 120×40">
            <div className="scanlines absolute inset-0 pointer-events-none" aria-hidden="true" />

            <div
              className="relative p-5 sm:p-8"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {/* Boot sequence */}
              <div className="mb-6">
                <AnimatePresence>
                  {bootLines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{
                        color:
                          line.includes("OK")
                            ? "var(--accent-green)"
                            : line.includes("Welcome")
                            ? "var(--accent-cyan)"
                            : line.startsWith("─")
                            ? "rgba(0,255,136,0.3)"
                            : "var(--text-muted)",
                        textAlign: "left",
                        fontWeight: line.includes("Welcome") ? 600 : 400,
                      }}
                    >
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Main content — shown after boot */}
              {bootLines.length >= bootSequence.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Prompt + name */}
                  <div className="flex items-baseline gap-2 flex-wrap mb-3">
                    <span style={{ color: "var(--accent-green)", fontSize: "0.9rem" }}>
                      visitor@filbert:~$
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      whoami
                    </span>
                  </div>

                  <div className="mb-4 pl-1 sm:pl-2">
                    <h1
                      className="font-bold leading-none text-4xl xs:text-5xl sm:text-7xl md:text-8xl"
                      style={{
                        fontFamily: "var(--font-display)",
                        background:
                          "linear-gradient(135deg, #00ff88 0%, #00d4ff 50%, #fff 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        letterSpacing: "-0.03em",
                      }}
                    >
                      Filbert
                    </h1>
                  </div>

                  {/* Role line */}
                  <div className="flex items-baseline gap-2 flex-wrap mb-3">
                    <span style={{ color: "var(--accent-green)", fontSize: "0.9rem" }}>
                      visitor@filbert:~$
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      cat role.txt
                    </span>
                  </div>

                  <div
                    className="mb-4 pl-2 text-lg sm:text-xl flex items-center gap-1 min-h-[1.75rem]"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    <span>{displayText}</span>
                    <span className="cursor-blink" aria-hidden="true" />
                  </div>

                  {/* Description */}
                  <div className="flex items-baseline gap-2 flex-wrap mb-2">
                    <span style={{ color: "var(--accent-green)", fontSize: "0.9rem" }}>
                      visitor@filbert:~$
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      cat bio.txt
                    </span>
                  </div>
                  <p
                    className="pl-2 text-sm sm:text-base leading-relaxed mb-6 max-w-xl"
                    style={{ color: "rgba(232,244,248,0.65)" }}
                  >
                    {activeBio}
                  </p>

                  {/* CTA Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 w-full">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => scrollToSection("projects")}
                      className="flex items-center justify-start gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "rgba(0,255,136,0.12)",
                        color: "var(--accent-green)",
                        border: "1px solid rgba(0,255,136,0.3)",
                        boxShadow: "0 0 20px rgba(0,255,136,0.1)",
                      }}
                      id="hero-view-work-btn"
                    >
                      <span style={{ color: "rgba(0,255,136,0.6)" }}>$</span>
                      view-projects
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => scrollToSection("contact")}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "rgba(0,212,255,0.08)",
                        color: "var(--accent-cyan)",
                        border: "1px solid rgba(0,212,255,0.25)",
                      }}
                      id="hero-contact-btn"
                    >
                      <span style={{ color: "rgba(0,212,255,0.6)" }}>$</span>
                      contact-me
                    </motion.button>

                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      href="/assets/Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "rgba(255,255,255,0.04)",
                        color: "var(--text-muted)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                      id="hero-resume-btn"
                    >
                      <span style={{ color: "rgba(255,255,255,0.25)" }}>$</span>
                      open resume.pdf
                    </motion.a>
                  </div>
                </motion.div>
              )}
            </div>
          </TerminalWindow>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="flex flex-col items-center mt-10 gap-2"
        >
          <span
            className="text-xs"
            style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}
          >
            scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8"
            style={{
              background:
                "linear-gradient(to bottom, var(--accent-green), transparent)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
