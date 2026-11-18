"use client";

import { ReactNode, useRef } from "react";
import { Globe, Layers, Smartphone } from "lucide-react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Words from "@/components/ui/Words";
import { useStory } from "@/lib/useStoryScroll";
import { sceneState } from "@/lib/sceneState";

/* ---------- small animated visuals, one per service ---------- */

function BrowserVisual() {
  return (
    <div className="glass !rounded-2xl w-full max-w-md overflow-hidden animate-[float_7s_ease-in-out_infinite]">
      <div className="flex gap-1.5 px-4 py-3" style={{ borderBottom: "1px solid var(--border-dim)" }}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.14)" }} />
        ))}
        <span className="ml-3 h-2.5 flex-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }} />
      </div>
      <div className="p-5 space-y-3">
        <div className="h-24 rounded-xl" style={{ background: "linear-gradient(120deg, rgba(139,92,246,.55), rgba(34,211,238,.4))" }} />
        <div className="h-3 w-3/4 rounded-full" style={{ background: "rgba(255,255,255,0.12)" }} />
        <div className="h-3 w-1/2 rounded-full" style={{ background: "rgba(255,255,255,0.07)" }} />
        <div className="flex items-end gap-2 h-16 pt-2">
          {[40, 65, 50, 80, 62, 95].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: "linear-gradient(to top, rgba(139,92,246,.7), rgba(34,211,238,.7))" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StackVisual() {
  const layers = [
    { label: "UI", color: "#22d3ee" },
    { label: "API", color: "#8b5cf6" },
    { label: "DB", color: "#f0abfc" },
  ];
  return (
    <div className="relative w-full max-w-md h-72 [perspective:900px]">
      {layers.map((l, i) => (
        <div
          key={l.label}
          className="glass !rounded-2xl absolute left-1/2 w-64 h-28 flex items-center justify-center text-lg font-semibold"
          style={{
            top: `${i * 78}px`,
            transform: "translateX(-50%) rotateX(58deg) rotateZ(-18deg)",
            borderColor: `${l.color}66`,
            color: l.color,
            fontFamily: "var(--font-mono)",
            boxShadow: `0 0 40px ${l.color}30`,
            animation: `float 6s ease-in-out ${i * 0.5}s infinite`,
          }}
        >
          {l.label}
        </div>
      ))}
    </div>
  );
}

function PhoneVisual() {
  return (
    <div className="glass !rounded-[2.2rem] w-56 p-3 mx-auto animate-[float_6s_ease-in-out_infinite]">
      <div className="rounded-[1.7rem] overflow-hidden p-4 space-y-3" style={{ background: "rgba(5,6,15,0.7)" }}>
        <div className="mx-auto w-16 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
        <div className="h-20 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(34,211,238,.55), rgba(139,92,246,.5))" }} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span className="flex-1 space-y-1.5">
              <span className="block h-2 w-3/4 rounded-full" style={{ background: "rgba(255,255,255,0.14)" }} />
              <span className="block h-2 w-1/2 rounded-full" style={{ background: "rgba(255,255,255,0.07)" }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface Service {
  icon: typeof Globe;
  title: string;
  body: string;
  points: string[];
  visual: ReactNode;
}

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Landing Pages",
    body: "Interactive, fast and SEO-friendly pages that turn visitors into leads, tuned for Core Web Vitals.",
    points: ["Motion and 3D where it helps", "SEO and analytics ready", "Responsive on every device"],
    visual: <BrowserVisual />,
  },
  {
    icon: Layers,
    title: "Full-Stack Web Architecture",
    body: "SaaS products and e-commerce systems designed to run smoothly and to scale as your business grows.",
    points: ["Auth, payments and dashboards", "Clean, maintainable codebase", "Built to be measured and scaled"],
    visual: <StackVisual />,
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    body: "One codebase for iOS and Android, with performance and polish that feel native.",
    points: ["iOS and Android from one codebase", "Smooth, responsive UI", "API and backend integration"],
    visual: <PhoneVisual />,
  },
];

export default function Services() {
  const pinRef = useRef<HTMLDivElement>(null);

  // Desktop: pin the section and slide the three panels sideways while the 3D core comes apart.
  // Phones and reduced-motion visitors get a plain vertical stack (no pin).
  useStory(pinRef, ({ gsap, root, desktop }) => {
    if (!desktop) return;
    const track = root.querySelector<HTMLElement>("[data-track]");
    const bar = root.querySelector<HTMLElement>("[data-bar]");
    if (!track) return;
    const distance = () => track.scrollWidth - window.innerWidth;
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root,
        pin: true,
        scrub: 0.6,
        start: "top top",
        end: () => `+=${distance()}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          sceneState.local = self.progress;
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
        },
        onLeave: () => (sceneState.local = 1),
        onLeaveBack: () => (sceneState.local = 0),
      },
    });
  });

  return (
    <Chapter id="services" scene={2}>
      <div ref={pinRef} className="relative lg:h-screen lg:overflow-hidden">
        <div className="px-6 pt-28 sm:px-10 lg:px-16 lg:absolute lg:top-24 lg:left-0 lg:right-0 lg:z-10 lg:pt-0 lg:pointer-events-none">
          <div className="max-w-6xl mx-auto flex items-end justify-between gap-8">
            <div>
              <Label index={3}>Services</Label>
              <Words as="h2" text="What I build." accentFrom={2} className="mt-4 text-4xl sm:text-5xl font-bold" />
            </div>
            <div className="hidden lg:block w-48 h-px relative" style={{ background: "var(--border-dim)" }} aria-hidden="true">
              <div data-bar className="absolute inset-0 origin-left" style={{ background: "linear-gradient(90deg,#8b5cf6,#22d3ee)", transform: "scaleX(0)" }} />
            </div>
          </div>
        </div>

        <div data-track className="flex flex-col lg:flex-row lg:w-[300vw] lg:h-full">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="lg:w-screen lg:h-full flex items-center px-6 py-16 sm:px-10 lg:px-16 lg:pt-40">
              <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div>
                  <div
                    className="text-[7rem] sm:text-[10rem] leading-none font-bold select-none"
                    style={{ WebkitTextStroke: "1px rgba(139,92,246,0.5)", color: "transparent", letterSpacing: "-0.04em" }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="-mt-6 sm:-mt-10 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.3)" }}>
                      <s.icon size={20} color="var(--accent-cyan)" />
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-bold" style={{ letterSpacing: "-0.02em" }}>
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-5 max-w-md leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {s.body}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm" style={{ color: "var(--text-primary)" }}>
                        <span style={{ color: "var(--accent-cyan)" }}>→</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center">{s.visual}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
