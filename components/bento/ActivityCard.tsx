"use client";

import { useEffect, useState } from "react";
import type { ActivityDay } from "@/app/api/github/activity/route";
import SpotlightCard from "./SpotlightCard";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; days: ActivityDay[]; total: number };

const LEVEL_MIX = [0, 30, 55, 80, 100];

const level = (count: number, max: number) => (count === 0 || max === 0 ? 0 : Math.min(4, Math.ceil((count / max) * 4)));

const label = (d: ActivityDay) =>
  `${new Date(`${d.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}: ${d.count} public event${d.count === 1 ? "" : "s"}`;

export default function ActivityCard() {
  const [state, setState] = useState<State>({ status: "loading" });
  const [active, setActive] = useState<ActivityDay | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/github/activity")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { days: ActivityDay[]; total: number }) => {
        if (!cancelled) setState({ status: "ready", days: d.days, total: d.total });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const days = state.status === "ready" ? state.days : [];
  const max = Math.max(0, ...days.map((d) => d.count));
  // GitHub-style grid: weeks run left to right, Sunday on top. Pad the first week's leading days.
  const lead = days.length ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;

  return (
    <SpotlightCard as="section" aria-labelledby="activity-title" className="flex flex-col gap-4 p-6 sm:p-8 lg:col-span-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 id="activity-title" className="text-lg font-semibold">
            Activity
          </h3>
          <p className="mt-1 text-sm text-muted">Public GitHub activity, last ~90 days.</p>
        </div>
        {state.status === "ready" && <p className="font-mono text-xs text-muted">{state.total} events</p>}
      </div>

      {state.status === "loading" && <div className="h-[110px] animate-pulse rounded-lg bg-surface-2" aria-label="Loading activity" />}

      {state.status === "error" && (
        <p className="rounded-lg bg-surface-2 p-4 text-sm text-muted">
          Live activity is unavailable right now.{" "}
          <a className="underline" href="https://github.com/Frtsnts10" target="_blank" rel="noopener noreferrer">
            See GitHub
          </a>
          .
        </p>
      )}

      {state.status === "ready" && (
        <>
          <div className="overflow-x-auto pb-1">
            <div role="group" aria-label="Contribution heatmap" className="grid w-max grid-flow-col grid-rows-7 gap-1">
              {Array.from({ length: lead }).map((_, i) => (
                <span key={`pad-${i}`} className="h-3.5 w-3.5" aria-hidden="true" />
              ))}
              {days.map((d) => {
                const l = level(d.count, max);
                return (
                  <button
                    key={d.date}
                    type="button"
                    aria-label={label(d)}
                    onMouseEnter={() => setActive(d)}
                    onFocus={() => setActive(d)}
                    onMouseLeave={() => setActive(null)}
                    onBlur={() => setActive(null)}
                    className="h-3.5 w-3.5 rounded-[3px] border border-line"
                    style={{ background: `color-mix(in srgb, var(--emerald) ${LEVEL_MIX[l]}%, var(--surface-2))` }}
                  />
                );
              })}
            </div>
          </div>
          <p className="min-h-5 font-mono text-xs text-muted" aria-hidden="true">
            {active ? label(active) : "Hover or focus a day for details"}
          </p>
        </>
      )}
    </SpotlightCard>
  );
}
