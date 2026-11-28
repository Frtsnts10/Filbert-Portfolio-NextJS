// Open pull requests and issues for recently active repos, fetched server-side with the
// optional GITHUB_TOKEN and cached at the edge, so visitors never hit GitHub's per-IP limit.
import { Octokit } from "octokit";
import { NextResponse } from "next/server";

const USERNAME = "Frtsnts10";
const RECENT_DAYS = 90;

export interface BuildingItem {
  repo: {
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    pushed_at: string;
  };
  prCount: number;
  issueCount: number;
}

export async function GET() {
  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN || undefined });

    const repos = await octokit.rest.repos.listForUser({
      username: USERNAME,
      sort: "pushed",
      per_page: 20,
      type: "owner",
    });

    const cutoff = Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000;
    const recent = repos.data
      .filter((repo) => repo.pushed_at && new Date(repo.pushed_at).getTime() > cutoff && (repo.open_issues_count ?? 0) > 0)
      .slice(0, 6);

    const items: BuildingItem[] = [];
    for (const repo of recent) {
      try {
        const [prs, issues] = await Promise.all([
          octokit.rest.pulls.list({ owner: USERNAME, repo: repo.name, state: "open", per_page: 100 }),
          octokit.rest.issues.listForRepo({ owner: USERNAME, repo: repo.name, state: "open", per_page: 100 }),
        ]);
        const prCount = prs.data.length;
        const issueCount = issues.data.filter((issue) => !issue.pull_request).length;
        if (prCount > 0 || issueCount > 0) {
          items.push({
            repo: {
              name: repo.name,
              description: repo.description,
              html_url: repo.html_url,
              language: repo.language ?? null,
              pushed_at: repo.pushed_at ?? "",
            },
            prCount,
            issueCount,
          });
        }
      } catch (err) {
        console.warn(`Skipping ${repo.name}:`, err);
      }
    }

    return NextResponse.json(items.slice(0, 4), {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch (error) {
    console.error("Error fetching progress:", error);
    // Generic body on purpose: no upstream error details for callers.
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 502 });
  }
}
