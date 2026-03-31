import { Octokit } from "octokit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Check if token exists
    if (!process.env.GITHUB_TOKEN) {
      console.warn("GITHUB_TOKEN not set, using public API");
    }

    const octokit = new Octokit({
      auth: process.env.GITHUB_TOKEN || undefined,
    });

    const repos = await octokit.rest.repos.listForUser({
      username: "Frtsnts10",
      sort: "updated",
      per_page: 100,
      type: "owner",
    });

    // Collect all languages from repos
    const languagesMap = new Map<string, number>();

    for (const repo of repos.data) {
      if (repo.language) {
        languagesMap.set(
          repo.language,
          (languagesMap.get(repo.language) || 0) + 1
        );
      }
    }

    // Sort by frequency and get top languages
    const languages = Array.from(languagesMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang)
      .slice(0, 12);

    // Add frameworks/tools
    const frameworks = ["Next.js", "React", "Tailwind CSS", "Framer Motion"];
    const allTechs = [...new Set([...languages, ...frameworks])];

    return NextResponse.json(allTechs);
  } catch (error) {
    console.error("Error fetching languages:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch languages",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
