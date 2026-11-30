import { SITE } from "@/lib/site";

// Hero and contact details shown across the site. About-section content lives in data/about.ts.

export interface Bio {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  timezone: string;
  available: boolean;
  email: string;
}

export const bio: Bio = {
  name: SITE.name,
  role: "Full-Stack Web & Mobile Developer",
  headline: "Full-Stack Web & Mobile Developer.",
  summary: "Jakarta-based developer building fast, scalable web and mobile products.",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  available: true,
  email: SITE.email,
};
