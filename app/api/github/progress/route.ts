// app/api/github/progress/route.ts
import { Octokit } from "octokit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
    const username = "Frtsnts10";

    const repos = await octokit.rest.repos.listForUser({
      username,
      sort: "pushed",
      per_page: 20,
      type: "owner",
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recentRepos = repos.data.filter((repo: any) => {
      if (!repo.pushed_at) return false;
      const pushedDate = new Date(repo.pushed_at);
      const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      return pushedDate > ninetyDaysAgo && repo.open_issues_count > 0;
    });

    const progressProjects = [];
    for (const repo of recentRepos.slice(0, 6)) {
      try {
        const [prs, issues] = await Promise.all([
          octokit.rest.pulls.list({ owner: username, repo: repo.name, state: "open" }),
          octokit.rest.issues.listForRepo({ 
            owner: username, 
            repo: repo.name, 
            state: "open" 
          })
        ]);

        const prCount = prs.data.length;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const issueCount = issues.data.filter((issue: any) => !issue.pull_request).length;

        if (prCount > 0 || issueCount > 0) {
          progressProjects.push({
            repo: {
              name: repo.name,
              description: repo.description || "No description",
              html_url: repo.html_url,
              stargazers_count: repo.stargazers_count,
              forks_count: repo.forks_count,
              pushed_at: repo.pushed_at,
            },
            prCount,
            issueCount,
          });
        }
      } catch (err) {
        console.warn(`Error processing ${repo.name}:`, err);
      }
    }

    return NextResponse.json(progressProjects.slice(0, 4), {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=59' }
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to fetch progress projects" }, { status: 500 });
  }
}
