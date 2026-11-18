"use client";

import { useEffect, useState } from "react";
import { GitPullRequest, CircleDot } from "lucide-react";
import Chapter from "@/components/ui/Chapter";
import Label from "@/components/ui/Label";
import Words from "@/components/ui/Words";

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  open_issues_count: number;
  language?: string | null;
  pushed_at: string;
}

interface Building {
  repo: GithubRepo;
  prCount: number;
  issueCount: number;
}

const GITHUB_USERNAME = "Frtsnts10";
const HEADERS = { Accept: "application/vnd.github.v3+json" };

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#264de4",
  Dart: "#00b4ab",
};

function ago(iso: string): string {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return "today";
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-days, "day");
}

type State = { status: "loading" } | { status: "error" } | { status: "ready"; items: Building[] };

function Content() {
  const [state, setState] = useState<State>({ status: "loading" });

  // Open PRs and issues from recently active repos, straight from the GitHub API.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=50&sort=pushed&direction=desc`, { headers: HEADERS });
        if (!res.ok) throw new Error(String(res.status));
        const repos: GithubRepo[] = await res.json();
        const cutoff = Date.now() - 90 * 86_400_000;
        const recent = repos.filter((r) => r.pushed_at && new Date(r.pushed_at).getTime() > cutoff && r.open_issues_count > 0).slice(0, 6);

        const items: Building[] = [];
        for (const repo of recent) {
          try {
            const base = `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}`;
            const [prs, issues] = await Promise.all([
              fetch(`${base}/pulls?state=open`, { headers: HEADERS }).then((r) => r.json()),
              fetch(`${base}/issues?state=open`, { headers: HEADERS }).then((r) => r.json()),
            ]);
            const prCount = Array.isArray(prs) ? prs.length : 0;
            const issueCount = Array.isArray(issues) ? issues.filter((i: { pull_request?: unknown }) => !i.pull_request).length : 0;
            if (prCount > 0 || issueCount > 0) items.push({ repo, prCount, issueCount });
          } catch {
            /* skip this repo */
          }
        }
        if (!cancelled) setState({ status: "ready", items: items.slice(0, 4) });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <div className="grid sm:grid-cols-2 gap-5">
        {[0, 1].map((i) => (
          <div key={i} className="glass h-44 animate-pulse" />
        ))}
      </div>
    );
  }

  if (state.status === "error" || state.items.length === 0) {
    return (
      <p className="glass p-8 text-sm" style={{ color: "var(--text-muted)" }}>
        {state.status === "error"
          ? "Live activity is unavailable right now."
          : "Nothing is open at the moment: no pull requests or issues waiting on recent repositories."}{" "}
        <a className="underline" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer">
          See GitHub activity
        </a>
        .
      </p>
    );
  }

  const max = Math.max(...state.items.map((b) => b.prCount + b.issueCount));
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {state.items.map(({ repo, prCount, issueCount }) => (
        <a
          key={repo.name}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="glass p-7 block transition-transform duration-300 hover:-translate-y-1.5"
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold capitalize" style={{ letterSpacing: "-0.01em" }}>
              {repo.name.replace(/[-_]/g, " ")}
            </h3>
            <span className="text-xs whitespace-nowrap" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>
              pushed {ago(repo.pushed_at)}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
            {repo.description || "No description available."}
          </p>

          <div className="mt-6 h-1.5 rounded-full overflow-hidden flex" style={{ background: "rgba(255,255,255,0.06)" }} aria-hidden="true">
            <span style={{ width: `${(prCount / max) * 100}%`, background: "#22d3ee" }} />
            <span style={{ width: `${(issueCount / max) * 100}%`, background: "#8b5cf6" }} />
          </div>
          <div className="mt-4 flex items-center gap-5 text-xs" style={{ fontFamily: "var(--font-mono)" }}>
            <span className="flex items-center gap-1.5" style={{ color: "#22d3ee" }}>
              <GitPullRequest size={13} /> {prCount} open PR{prCount === 1 ? "" : "s"}
            </span>
            <span className="flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
              <CircleDot size={13} /> {issueCount} open issue{issueCount === 1 ? "" : "s"}
            </span>
            {repo.language && (
              <span className="ml-auto flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[repo.language] ?? "#6b7a8d" }} />
                {repo.language}
              </span>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

export default function ProjectsProgress() {
  return (
    <Chapter id="progress" scene={6} className="px-6 py-28 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <Label index={7}>Now building</Label>
          <Words as="h2" text="What's in progress." accentFrom={1} className="mt-4 text-4xl sm:text-6xl font-bold" />
          <p className="mt-4 max-w-md text-sm" style={{ color: "var(--text-muted)" }}>
            Live from GitHub: open pull requests and issues on recently active repositories.
          </p>
        </div>
        <Content />
      </div>
    </Chapter>
  );
}
