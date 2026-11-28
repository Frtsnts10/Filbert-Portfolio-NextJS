"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Words from "@/components/ui/Words";
import { SITE, whatsappUrl } from "@/lib/site";

interface Channel {
  id: string;
  name: string;
  hint: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  color: string;
}

// Channels without a value in lib/site.ts are skipped.
function getChannels(): Channel[] {
  const wa = whatsappUrl();
  const list: (Channel | null)[] = [
    wa ? { id: "whatsapp", name: "WhatsApp", hint: "Fastest way to start a chat", href: wa, icon: FaWhatsapp, color: "#25d366" } : null,
    SITE.email ? { id: "email", name: "Email", hint: SITE.email, href: `mailto:${SITE.email}`, icon: Mail, color: "#f0abfc" } : null,
    SITE.linkedin.url ? { id: "linkedin", name: "LinkedIn", hint: "Professional profile", href: SITE.linkedin.url, icon: FaLinkedin, color: "#22d3ee" } : null,
    SITE.github.url ? { id: "github", name: "GitHub", hint: `@${SITE.github.handle}`, href: SITE.github.url, icon: FaGithub, color: "#eaf0ff" } : null,
  ];
  return list.filter((c): c is Channel => c !== null);
}

// Button that leans towards the cursor. Mouse only; does nothing on touch or reduced motion.
function Magnetic({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => !matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
  return (
    <div
      ref={ref}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={style}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || !ok()) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
      }}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const channels = getChannels();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is visible and selectable */
    }
  };

  return (
    <>
      <Chapter id="contact" scene={8} className="min-h-screen flex flex-col justify-center px-6 py-28 sm:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto w-full">
          <Label index={9}>Contact</Label>
          <Words as="h2" text="Let's build something great." accentFrom={2} className="mt-6 text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.98]" />
          <p className="mt-6 max-w-lg" style={{ color: "var(--text-muted)" }}>
            Have a project in mind? Tell me what you need and I&apos;ll get back to you.
          </p>

          {SITE.email && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="text-lg sm:text-2xl font-medium break-all" style={{ fontFamily: "var(--font-mono)" }}>
                {SITE.email}
              </span>
              <button
                type="button"
                onClick={copyEmail}
                className="glass !rounded-xl inline-flex items-center gap-2 px-4 py-2 text-xs cursor-pointer"
                style={{ fontFamily: "var(--font-mono)", color: copied ? "var(--accent-cyan)" : "var(--text-muted)" }}
                aria-live="polite"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channels.map((c) => (
              <Magnetic key={c.id}>
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="glass group flex flex-col justify-between gap-10 p-6 h-40 transition-colors hover:border-[color:var(--border-glow)]"
                  aria-label={`Connect via ${c.name}`}
                >
                  <span className="flex items-center justify-between">
                    <c.icon size={22} style={{ color: c.color }} />
                    <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--text-dim)" }} />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold">{c.name}</span>
                    <span className="block text-xs mt-0.5 truncate" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                      {c.hint}
                    </span>
                  </span>
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </Chapter>

      <footer className="relative w-full py-8 px-6" style={{ borderTop: "1px solid var(--border-dim)" }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
          <div suppressHydrationWarning>© {new Date().getFullYear()} F-Root · Jakarta, Indonesia</div>
          <div>
            Built with <span style={{ color: "#22d3ee" }}>Next.js</span> · <span style={{ color: "#8b5cf6" }}>Three.js</span> · <span style={{ color: "#f0abfc" }}>GSAP</span>
          </div>
        </div>
      </footer>
    </>
  );
}
