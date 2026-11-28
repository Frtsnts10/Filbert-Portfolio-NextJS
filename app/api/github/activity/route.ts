// Daily counts of public GitHub events for the last ~90 days (all GitHub exposes through this
// endpoint). Fetched server-side with the optional GITHUB_TOKEN and cached at the edge.
import { NextResponse } from "next/server";

const USERNAME = "Frtsnts10";
const WINDOW_DAYS = 91; // 13 full weeks
const PAGES = 3; // GitHub keeps at most 300 public events

export interface ActivityDay {
  date: string; // YYYY-MM-DD (UTC)
  count: number;
}

interface GithubEvent {
  created_at: string | null;
}

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN || undefined;
    const events: GithubEvent[] = [];

    for (let page = 1; page <= PAGES; page++) {
      const res = await fetch(`https://api.github.com/users/${USERNAME}/events/public?per_page=100&page=${page}`, {
        headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
      const batch: GithubEvent[] = await res.json();
      events.push(...batch);
      if (batch.length < 100) break;
    }

    const counts = new Map<string, number>();
    for (const e of events) {
      if (!e.created_at) continue;
      const day = e.created_at.slice(0, 10);
      counts.set(day, (counts.get(day) ?? 0) + 1);
    }

    const today = new Date();
    const days: ActivityDay[] = [];
    for (let i = WINDOW_DAYS - 1; i >= 0; i--) {
      const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
      const key = isoDay(d);
      days.push({ date: key, count: counts.get(key) ?? 0 });
    }

    return NextResponse.json(
      { days, total: days.reduce((n, d) => n + d.count, 0) },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("Error fetching activity:", error);
    // Generic body on purpose: no upstream error details for callers.
    return NextResponse.json({ error: "Failed to fetch activity" }, { status: 502 });
  }
}
