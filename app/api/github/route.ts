import { Octokit } from "octokit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const octokit = new Octokit({
      auth: process.env.GITHUB_TOKEN, // Optional: for higher rate limits
    });

    const repos = await octokit.rest.repos.listForUser({
      username: "Frtsnts10",
      sort: "updated",
      per_page: 100,
      type: "owner",
    });

    // 3. Filter and format GitHub repos
    const githubProjects = repos.data
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .filter((repo: any) => !repo.fork && repo.description)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((repo: any) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language || "JavaScript",
        stars: repo.stargazers_count,
        topics: repo.topics || [],
        updated: repo.updated_at,
        source: "github"
      }));

    // 4. Sort by date
    const allProjects = githubProjects
      .sort((a, b) => new Date(b.updated).getTime() - new Date(a.updated).getTime());

    return NextResponse.json(allProjects);
  } catch (error) {
    console.error("Error fetching repos:", error);
    return NextResponse.json(
      { error: "Failed to fetch repositories" },
      { status: 500 }
    );
  }
}
