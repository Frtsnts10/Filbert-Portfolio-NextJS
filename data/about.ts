// Everything the About section shows. Edit the arrays below; the UI renders them as-is.
// TODO(owner): check every year label and role against your real dates.

export const aboutParagraphs: string[] = [
  "I'm a Jakarta-based Full-Stack Web & Mobile Developer and the builder behind Akarcode Studio. I like owning a product from the first database table to the last pixel: Next.js on the web, Flutter on mobile, Firebase and Node.js underneath.",
  "I care about systems that stay secure and understandable as they grow, from server-side auth and encrypted secrets to interfaces that feel quick and uncluttered. Every project is a chance to learn something and ship something useful.",
];

export const focusBadges = ["End-to-End Systems", "Security-First", "Clean UI/UX"] as const;

export type TimelineKind = "Studio" | "Work" | "Education";

export interface TimelineItem {
  /** Short mono label, e.g. "2026" or "2024 – 25". */
  year: string;
  title: string;
  org: string;
  kind: TimelineKind;
  /** Optional one-line note. */
  note?: string;
  current?: boolean;
}

// Newest first.
export const timeline: TimelineItem[] = [
  { year: "2026 – Now", title: "Builder", org: "Akarcode Studio", kind: "Studio", note: "Digital products and custom builds.", current: true },
  { year: "2025 – Now", title: "Data Entry Specialist", org: "PT. Vysco Indo Pratama", kind: "Work", current: true },
  { year: "2024 – 25", title: "Software Engineer (Part-time)", org: "Ganymede Intelligence Systems", kind: "Work" },
  { year: "2022 – 23", title: "IT Front-End Developer", org: "PT. Uruz Solusi Teknologi", kind: "Work" },
  { year: "2021", title: "IT Support, UI/UX & Fullstack Intern", org: "Orang Tua Group", kind: "Work", note: "Three internships." },
  { year: "Graduated", title: "B.Sc. Information Technology", org: "Tarumanagara University", kind: "Education" },
];

export interface StackGroup {
  label: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  { label: "Web", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Figma"] },
  { label: "Mobile", items: ["Flutter", "Dart"] },
  { label: "Backend & Infra", items: ["Node.js", "Firebase", "Cloud Functions", "MongoDB", "SQL", "Python", "Docker", "Git", "Vercel"] },
];
