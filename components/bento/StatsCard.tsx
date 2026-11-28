"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { bio, products } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import SpotlightCard from "./SpotlightCard";

function useClock(timeZone: string) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  return {
    time: new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now),
    date: new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", day: "numeric", month: "short" }).format(now),
  };
}

export default function StatsCard() {
  const { projects } = usePortfolio();
  const clock = useClock(bio.timezone);
  const live = products.filter((p) => !p.sample).length;

  // Every number comes from real data: GitHub repos and products that are actually for sale.
  const metrics = [
    { label: "Projects shipped", value: projects.length ? String(projects.length) : "—" },
    { label: "Digital products", value: live > 0 ? String(live) : "Soon" },
    { label: "Stack focus", value: "Next.js · Flutter" },
  ];

  return (
    <SpotlightCard as="section" aria-label="Local time and quick stats" className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6 lg:col-span-4">
      <div>
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted">
          <MapPin size={13} aria-hidden="true" />
          {bio.location}
        </p>
        <p className="mt-3 font-mono text-4xl font-medium tabular-nums tracking-tight sm:text-5xl" aria-label="Current time in Jakarta">
          {clock ? clock.time : "--:--:--"}
        </p>
        <p className="mt-1 font-mono text-xs text-muted">{clock ? `${clock.date} · ` : ""}WIB (UTC+7)</p>
      </div>

      <dl className="grid grid-cols-2 gap-x-3 gap-y-4 border-t border-line pt-5">
        {metrics.map((m) => (
          <div key={m.label} className={m.label === "Stack focus" ? "col-span-2" : undefined}>
            <dd className="font-mono text-base font-medium leading-tight sm:text-lg">{m.value}</dd>
            <dt className="mt-1 text-[11px] leading-snug text-muted">{m.label}</dt>
          </div>
        ))}
      </dl>
    </SpotlightCard>
  );
}
