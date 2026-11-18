"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { uiSound } from "@/lib/uiSound";

const CHAPTERS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Works" },
  { id: "experience", label: "Experience" },
  { id: "languages", label: "Stack" },
  { id: "progress", label: "Building" },
  { id: "faq", label: "Why me" },
  { id: "contact", label: "Contact" },
];
const MENU = CHAPTERS.filter((c) => ["about", "services", "projects", "experience", "languages", "contact"].includes(c.id));

function SoundToggle() {
  const on = useSyncExternalStore(uiSound.subscribe, uiSound.isEnabled, () => false);
  return (
    <button
      type="button"
      onClick={() => uiSound.setEnabled(!on)}
      aria-pressed={on}
      aria-label={on ? "Turn UI sounds off" : "Turn UI sounds on"}
      title={on ? "Sound on" : "Sound off"}
      className="p-2 rounded-full cursor-pointer transition-colors"
      style={{ color: on ? "var(--accent-cyan)" : "var(--text-muted)", border: `1px solid ${on ? "rgba(34,211,238,0.4)" : "var(--border-dim)"}` }}
    >
      {on ? <Volume2 size={15} /> : <VolumeX size={15} />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const startY = window.scrollY;
    // Pinned chapters sit inside a pin-spacer; aim at the spacer's top when there is one.
    const target = (el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el).getBoundingClientRect().top + startY;
    animate(startY, target, { duration: 0.9, ease: "easeInOut", onUpdate: (v) => window.scrollTo(0, v) });
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      const mid = scrollY + innerHeight * 0.4;
      let current = "hero";
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top + scrollY <= mid) current = c.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,820px)]">
        <div className="glass !rounded-full flex items-center justify-between pl-5 pr-2 py-2 relative overflow-hidden">
          <button type="button" onClick={() => go("hero")} className="font-bold tracking-tight cursor-pointer" style={{ fontFamily: "var(--font-mono)" }} aria-label="Go to top">
            <span className="grad-text">F-Root</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {MENU.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(c.id)}
                className="px-3 py-1.5 rounded-full text-sm transition-colors cursor-pointer"
                style={{ color: active === c.id ? "var(--text-primary)" : "var(--text-muted)", background: active === c.id ? "rgba(139,92,246,0.18)" : "transparent" }}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <button
              type="button"
              className="md:hidden p-2 rounded-full cursor-pointer"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border-dim)" }}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          <div className="absolute left-0 bottom-0 h-px w-full origin-left" style={{ background: "linear-gradient(90deg,#8b5cf6,#22d3ee,#f0abfc)", transform: `scaleX(${progress})` }} aria-hidden="true" />
        </div>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="glass !rounded-3xl mt-2 p-3 flex flex-col">
              {CHAPTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    go(c.id);
                    setOpen(false);
                  }}
                  className="text-left px-4 py-2.5 rounded-xl text-sm cursor-pointer"
                  style={{ color: active === c.id ? "var(--text-primary)" : "var(--text-muted)", background: active === c.id ? "rgba(139,92,246,0.18)" : "transparent" }}
                >
                  {c.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Chapter dots */}
      <ul className="hidden xl:flex flex-col gap-3 fixed right-6 top-1/2 -translate-y-1/2 z-40" aria-label="Chapters">
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => go(c.id)} className="group flex items-center justify-end gap-3 cursor-pointer" aria-label={`Go to ${c.label}`}>
              <span className="text-[11px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                {c.label}
              </span>
              <span
                className="block rounded-full transition-all"
                style={{ width: active === c.id ? 22 : 7, height: 7, background: active === c.id ? "linear-gradient(90deg,#8b5cf6,#22d3ee)" : "rgba(255,255,255,0.2)" }}
              />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
