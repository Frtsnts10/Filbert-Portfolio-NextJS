import { SITE } from "@/lib/site";

// ---------------------------------------------------------------------------
// Everything the homepage shows that is not fetched from GitHub lives here.
// Strongly typed so a typo in a product or case study fails the build.
// ---------------------------------------------------------------------------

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
  headline: "Full-Stack Web & Mobile Developer. Digital Product Creator.",
  summary:
    "Jakarta-based developer building fast, scalable web and mobile products. I'm also packaging what I learn into templates and tools you can use in your own projects.",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  available: true,
  email: SITE.email,
};

// --- Products ---------------------------------------------------------------

export const PRODUCT_CATEGORIES = ["Templates", "Starter Kits", "Tools"] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
export type ProductBadge = "Best Seller" | "New" | "Free";

export interface Product {
  id: string;
  title: string;
  tagline: string;
  category: ProductCategory;
  /** Display price, e.g. "Rp 99k" or "$19". */
  price: string;
  /** Optional strikethrough price for promos. */
  originalPrice?: string;
  badge?: ProductBadge;
  /** Direct checkout link (Lynk.id, Gumroad, Lemon Squeezy, WhatsApp...). Empty = not for sale yet. */
  checkoutUrl: string;
  features: string[];
  license: string;
  format: string;
  /** Optional gallery images (paths under /public or absolute URLs). */
  images?: string[];
  /** Placeholder entry: shown with a "Sample" label and a disabled buy button. */
  sample: boolean;
}

// TODO(owner): replace these placeholders with real products. Set `sample: false` and a real
// `checkoutUrl` to enable the Buy button; remove the entries you don't need.
export const products: Product[] = [
  {
    id: "sample-saas-starter",
    title: "SaaS Starter Kit",
    tagline: "Auth, billing hooks and a dashboard shell to start a SaaS faster.",
    category: "Starter Kits",
    price: "Rp 99k",
    originalPrice: "Rp 149k",
    badge: "New",
    checkoutUrl: "",
    features: ["Next.js App Router + TypeScript", "Auth and role-based access", "Billing-ready structure", "Dashboard layout and components"],
    license: "Single project license",
    format: "Source code (Git repository)",
    sample: true,
  },
  {
    id: "sample-portfolio-template",
    title: "Developer Portfolio Template",
    tagline: "A clean, fast portfolio you can make your own in an afternoon.",
    category: "Templates",
    price: "Rp 59k",
    checkoutUrl: "",
    features: ["Responsive, accessible layout", "Dark and light themes", "Content in one data file", "Deploy-ready for Vercel"],
    license: "Personal and commercial use",
    format: "Source code (ZIP)",
    sample: true,
  },
  {
    id: "sample-landing-kit",
    title: "Landing Page Kit",
    tagline: "Sections you can mix and match for product and launch pages.",
    category: "Templates",
    price: "Free",
    badge: "Free",
    checkoutUrl: "",
    features: ["Hero, pricing and FAQ sections", "Tailwind CSS", "SEO-friendly markup"],
    license: "MIT",
    format: "Source code (ZIP)",
    sample: true,
  },
  {
    id: "sample-dev-toolkit",
    title: "Dev Toolkit",
    tagline: "Scripts and snippets that speed up everyday builds.",
    category: "Tools",
    price: "$9",
    originalPrice: "$15",
    badge: "Best Seller",
    checkoutUrl: "",
    features: ["Project scaffolding scripts", "Reusable code snippets", "Lifetime updates"],
    license: "Single user license",
    format: "CLI scripts + documentation",
    sample: true,
  },
];

// --- Case studies -----------------------------------------------------------
// Optional, keyed by GitHub repository name. Every field is optional and only what you write is
// shown in the drawer; the page never invents a problem, solution or metric.
export interface CaseStudy {
  overview?: string;
  problem?: string;
  solution?: string;
  stack?: string[];
  metrics?: { label: string; value: string }[];
}

export const caseStudies: Record<string, CaseStudy> = {};

// --- Stack ------------------------------------------------------------------

export interface StackItem {
  name: string;
  color: string;
  icon: string;
}

export const stack: StackItem[] = [
  { name: "Next.js", color: "#e4e4e7", icon: "N" },
  { name: "React", color: "#61dafb", icon: "⚛" },
  { name: "TypeScript", color: "#3178c6", icon: "TS" },
  { name: "Tailwind CSS", color: "#06b6d4", icon: "tw" },
  { name: "Flutter", color: "#02a8f4", icon: "F" },
  { name: "Firebase", color: "#ffa500", icon: "Fb" },
  { name: "Vercel", color: "#e4e4e7", icon: "▲" },
  { name: "Node.js", color: "#339933", icon: "⬡" },
  { name: "JavaScript", color: "#f1e05a", icon: "JS" },
  { name: "Python", color: "#3572a5", icon: "Py" },
  { name: "MongoDB", color: "#13aa52", icon: "DB" },
  { name: "SQL", color: "#336791", icon: "SQL" },
  { name: "Git", color: "#f05032", icon: "G" },
  { name: "Figma", color: "#a259ff", icon: "◈" },
  { name: "Docker", color: "#2496ed", icon: "🐳" },
];

// --- About page -------------------------------------------------------------

export const aboutIntro: string[] = [
  "Passionate Front-End Developer and Software Engineer. Currently working as a freelancer and part-time software engineer. I specialize in creating seamless user experiences while bridging technical and creative solutions.",
  "I thrive on creating solutions that matter and bringing ideas to life through code. Every project is an opportunity to learn, grow, and deliver real value.",
];

export interface School {
  name: string;
  program?: string;
  years: string;
  note?: string;
}

export interface University {
  name: string;
  major: string;
  status: string;
  years?: string;
  note?: string;
}

export const education: { school: School | null; university: University } = {
  // TODO(owner): fill in your school to replace the "Coming soon" card on /about.
  school: null,
  university: {
    name: "Tarumanagara University",
    major: "Information Technology",
    status: "Graduated",
  },
};

// Repository prefix used to find the thesis project among your GitHub repos.
export const thesisRepoPrefix = "skripsi";

export interface Role {
  id: string;
  type: "Work" | "Internship";
  company: string;
  position: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
}

export const experience: Role[] = [
  {
    id: "vysco-data-entry",
    type: "Work",
    company: "PT. Vysco Indo Pratama",
    position: "Data Entry Specialist",
    period: "Feb 2025 – Present",
    location: "Jakarta, Indonesia",
    description: "Managed high-volume data entry operations ensuring accuracy and efficiency in data processing workflows.",
    achievements: [
      "Processed large datasets maintaining 99.9% accuracy rate",
      "Streamlined data validation processes reducing errors by 40%",
      "Implemented automated data entry tools improving productivity",
    ],
  },
  {
    id: "ganymede-swe",
    type: "Work",
    company: "Ganymede Intelligence Systems",
    position: "Software Engineer (Part-time)",
    period: "Jun 2024 – Jun 2025",
    location: "Jakarta, Indonesia",
    description: "Part-time software engineering role developing web applications and features.",
    achievements: [
      "Developed web applications using modern JavaScript frameworks",
      "Participated in code reviews and collaborative development",
      "Optimized application performance and user experience",
    ],
  },
  {
    id: "saltpartners-consultant",
    type: "Work",
    company: "Saltpartners Group",
    position: "Financial & Insurance Consultant",
    period: "Jun 2023 – Dec 2023",
    location: "Jakarta, Indonesia",
    description: "Provided financial consulting while developing internal dashboards and tools.",
    achievements: [
      "Analyzed financial data and provided strategic recommendations",
      "Built custom dashboards for data visualization",
      "Communicated complex concepts to non-technical stakeholders",
    ],
  },
  {
    id: "uruz-frontend",
    type: "Work",
    company: "PT. Uruz Solusi Teknologi",
    position: "IT Front-End Developer",
    period: "Nov 2022 – Apr 2023",
    location: "Jakarta, Indonesia",
    description: "Developed and maintained front-end applications using modern technologies.",
    achievements: [
      "Built responsive web interfaces with React and Next.js",
      "Implemented UI/UX improvements increasing user engagement",
      "Integrated REST APIs and third-party services",
    ],
  },
  {
    id: "vysco-ops",
    type: "Work",
    company: "PT. Vysco Indo Pratama",
    position: "Operational Staff",
    period: "May 2022 – Oct 2022",
    location: "Jakarta, Indonesia",
    description: "Managed detailed reporting on key metrics enabling data-driven decision-making.",
    achievements: [
      "Improved invoicing process with streamlined workflows",
      "Facilitated 20% more frequent inter-division communication",
      "Fostered collaborative work environment",
    ],
  },
  {
    id: "otg-it-support",
    type: "Internship",
    company: "Orang Tua Group",
    position: "IT Support Intern",
    period: "Sept 2021 – Dec 2021",
    location: "Jakarta, Indonesia",
    description: "Provided technical support and troubleshooting for company systems.",
    achievements: [
      "Resolved technical issues for 50+ users",
      "Documented support procedures and best practices",
      "Collaborated with IT team on system maintenance",
    ],
  },
  {
    id: "otg-uiux",
    type: "Internship",
    company: "Orang Tua Group",
    position: "UI/UX Design Intern",
    period: "Aug 2021",
    location: "Jakarta, Indonesia",
    description: "Designed user interfaces and experiences for company applications.",
    achievements: [
      "Created wireframes and prototypes using Figma",
      "Conducted user research and usability testing",
      "Delivered design systems and component libraries",
    ],
  },
  {
    id: "otg-fullstack",
    type: "Internship",
    company: "Orang Tua Group",
    position: "Fullstack Developer Intern",
    period: "Jul 2021",
    location: "Jakarta, Indonesia",
    description: "Developed full-stack web applications using modern frameworks.",
    achievements: [
      "Built REST APIs with Node.js and Express",
      "Created responsive front-end interfaces",
      "Integrated databases and implemented authentication",
    ],
  },
];

export interface Activity {
  title: string;
  role: string;
  period: string;
  description: string;
}

// TODO(owner): add organizations, competitions, communities or hobbies. While this list is empty,
// /about shows a "Coming soon" card instead.
export const activities: Activity[] = [];

// --- Projects ---------------------------------------------------------------

/** How many of the newest projects the homepage shows; the rest live on /projects. */
export const FEATURED_PROJECT_COUNT = 6;

// Optional hand-made screenshots, keyed by GitHub repository name. Put the image files under
// /public (e.g. /public/screenshots/my-repo-1.png) and list them here as "/screenshots/my-repo-1.png".
// Without an entry, the modal falls back to an automatic screenshot of the live demo (when the repo
// has a Website set) and then to GitHub's generated repository card.
export const projectScreenshots: Record<string, string[]> = {};
