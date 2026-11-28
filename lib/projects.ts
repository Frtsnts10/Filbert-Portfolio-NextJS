export interface Project {
  id: string | number;
  name: string;
  description: string | null;
  url: string;
  homepage?: string | null;
  language: string | null;
  stars: number;
  topics: string[];
  updated: string;
  created: string;
  source: "github";
}

export const GITHUB_USERNAME = "Frtsnts10";

// Repos that should never appear in the portfolio (e.g. the profile README repo).
const HIDDEN_REPOS = new Set<string>([GITHUB_USERNAME.toLowerCase()]);

interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  updated_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
}

// Plain fetch (not Octokit): Octokit's throttling plugin sleeps on rate-limit
// responses, which would stall the page build instead of failing fast.
async function listRepos(token?: string): Promise<GithubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(10_000),
    }
  );
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  return res.json();
}

// Local-preview only: the sandbox cannot reach api.github.com, so PREVIEW_SAMPLE_PROJECTS=1
// shows clearly fake sample cards. Never set this in production.
const SAMPLE: Project[] = [
  ["household-otp-netflix", "TypeScript", ["automation", "expressjs", "imap"], true],
  ["mybrand-auth", "TypeScript", ["auth", "authentication", "demo"], true],
  ["skripsi-rekomendasi-mk", "EJS", ["javascript", "ejs"], false],
  ["vysco-purchase", "TypeScript", ["nextjs"], false],
  ["demo-portfolio-html", "JavaScript", ["css", "html", "javascript"], false],
  ["project-pokedex-flutter", "Dart", ["flutter", "mobile"], false],
  ["shopbag-webstore-nextjs", "TypeScript", ["nextjs", "ecommerce"], false],
  ["task-it-nextjs-react", "TypeScript", ["react", "nextjs"], false],
  ["netspy-itam", "TypeScript", ["monitoring"], false],
].map(([name, language, topics, live], i) => ({
  id: i + 1,
  name: name as string,
  description: "Sample project card (preview data).",
  url: `https://github.com/${GITHUB_USERNAME}/${name}`,
  homepage: live ? `https://example.com/${name}` : null,
  language: language as string,
  stars: 0,
  topics: topics as string[],
  updated: new Date(Date.UTC(2026, 10, 28 - i * 9)).toISOString(),
  created: new Date(Date.UTC(2026, 0, 5 + i)).toISOString(),
  source: "github" as const,
}));


export async function getProjects(): Promise<Project[]> {
  if (process.env.PREVIEW_SAMPLE_PROJECTS === "1") return SAMPLE;
  try {
    const token = process.env.GITHUB_TOKEN || undefined;
    // A missing/expired token must not hide the projects: public repos are
    // readable without auth, so retry anonymously if the authenticated call fails.
    const repos = await listRepos(token).catch((err) => {
      if (!token) throw err;
      console.warn("GitHub request with GITHUB_TOKEN failed, retrying anonymously:", err.message);
      return listRepos();
    });

    return repos
      .filter((repo) => !repo.fork && !repo.archived && !HIDDEN_REPOS.has(repo.name.toLowerCase()))
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description ?? null,
        url: repo.html_url,
        homepage: repo.homepage || null,
        language: repo.language ?? null,
        stars: repo.stargazers_count ?? 0,
        topics: repo.topics ?? [],
        updated: repo.updated_at ?? "",
        created: repo.created_at ?? "",
        source: "github" as const,
      }))
      .sort((a, b) => new Date(b.updated).getTime() - new Date(a.updated).getTime());
  } catch (error) {
    console.error("Failed to fetch projects from GitHub", error);
    return [];
  }
}
