"use client";

import { motion } from "framer-motion";
import { Globe, Layers, Smartphone } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Landing Pages",
    body: "Interactive, fast and SEO-friendly pages that turn visitors into leads. Built with modern web tooling and tuned for Core Web Vitals.",
    points: ["Motion and 3D where it helps", "SEO and analytics ready", "Responsive on every device"],
  },
  {
    icon: Layers,
    title: "Full-Stack Web Architecture",
    body: "SaaS products and e-commerce systems designed to run smoothly and to scale as your business grows.",
    points: ["Auth, payments and dashboards", "Clean, maintainable codebase", "Built to be measured and scaled"],
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    body: "One codebase for iOS and Android with performance and polish that feel native.",
    points: ["iOS and Android from one codebase", "Smooth, responsive UI", "API and backend integration"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative flex flex-col items-center px-6 py-24 sm:px-10 sm:py-32">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="badge-terminal inline-block mb-3">services</span>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.03em" }}
          >
            What I <span className="grad-text">build.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Three focused services, from a first launch to a production platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass p-7 flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
              data-sound
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.3)" }}
              >
                <s.icon size={20} color="var(--accent-cyan)" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                {s.body}
              </p>
              <ul className="mt-auto space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="text-xs flex gap-2" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--accent-cyan)" }}>›</span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
