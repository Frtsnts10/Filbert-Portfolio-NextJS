import type { Project } from "@/lib/projects";

// "household-otp_netflix" -> "Household Otp Netflix"
export function projectTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function initials(name: string): string {
  const words = projectTitle(name).split(" ").filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0]?.slice(0, 2) ?? "").toUpperCase();
}

// Stable gradient per name, so a card keeps the same "thumbnail" between renders and builds.
export function gradientFor(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const a = 235 + (h % 50); // indigo to violet range
  const b = 160 + ((h >> 8) % 60); // teal to cyan range
  return `linear-gradient(135deg, hsl(${a} 70% 55% / 0.85), hsl(${b} 70% 45% / 0.7))`;
}

// GitHub's "Website" field; accept bare domains, but only ever link to http(s) URLs.
export function liveUrl(project: Pick<Project, "homepage">): string | null {
  const homepage = project.homepage?.trim();
  if (!homepage) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(homepage) ? homepage : `https://${homepage}`);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

// "Nov 2026"; fixed to UTC so server and browser render the same text.
export function monthYear(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}
