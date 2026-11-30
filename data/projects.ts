// Single source of truth for the six flagship projects. Curated by hand: nothing here is fetched
// from GitHub, so practice repositories never reach the homepage.
//
// Assets: put a cover at /public/projects/<slug>/cover.webp and optional screenshots next to it
// (e.g. /public/projects/<slug>/01.webp), then list the screenshots below. Until a file exists the UI
// falls back to a gradient + monogram.
//
// TODO(owner): add `liveUrl` / `githubUrl` for each project once you want the buttons to appear.

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  role: string;
  year: string;
  thumbnail: string; // e.g. "/projects/jual-beli-saas/cover.webp"
  screenshots: ProjectScreenshot[];
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "jual-beli-saas",
    title: "Jual Beli SaaS (Storefront & Dashboard)",
    tagline: "Multi-store digital product marketplace with single-payment QRIS checkout.",
    category: "SaaS / E-commerce",
    role: "Full-Stack Developer",
    year: "2026",
    thumbnail: "/projects/jual-beli-saas/cover.webp",
    screenshots: [],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    overview:
      "A multi-store storefront for digital products, paired with a seller dashboard to manage stores, products, vouchers and warranties.",
    problem:
      "Small digital sellers need one place to list products and take payment, without a heavy payment-gateway integration for every store.",
    solution:
      "A shared storefront where a single cart pays through one QRIS code, buyers upload proof of payment, and each store manages its own catalogue, vouchers and warranty claims from a dashboard.",
    features: [
      "Multi-store storefront for digital products",
      "One-payment cart with QRIS",
      "Payment proof upload and verification",
      "Dashboard for stores, products, vouchers and warranties",
    ],
    highlights: [
      "Multi-tenant data model: every store only sees its own orders and products",
      "Single QRIS payment covering items from several stores",
      "Voucher and warranty flows built into the order lifecycle",
    ],
  },
  {
    slug: "fin-app",
    title: "Fin-App (Personal Finance & Bank Parser)",
    tagline: "Multi-currency finance app that parses Indonesian bank e-statements.",
    category: "Mobile / Fintech",
    role: "Full-Stack Developer",
    year: "2026",
    thumbnail: "/projects/fin-app/cover.webp",
    screenshots: [],
    techStack: ["Flutter", "Firebase", "Dart"],
    overview:
      "A personal finance app built with Flutter and Firebase that tracks money across currencies and imports transactions straight from bank PDF statements.",
    problem:
      "Tracking spending by hand is tedious, and every Indonesian bank formats its e-statement differently.",
    solution:
      "Dedicated parsers turn seven bank e-statement PDF formats into structured transactions, backed by analytics, TOTP two-factor authentication and a CI pipeline that keeps the parsers honest.",
    features: [
      "Multi-currency accounts and transactions",
      "7 PDF e-statement parsers for Indonesian banks",
      "2FA with TOTP",
      "Spending analytics",
    ],
    highlights: [
      "36 unit tests run in CI to guard parser regressions",
      "Parsers isolated per bank, so adding a bank does not touch the others",
      "Firebase backend with TOTP-protected sign-in",
    ],
  },
  {
    slug: "household-otp",
    title: "Household OTP Automation",
    tagline: "Automatic OTP retrieval over IMAP, split into a web app and a background worker.",
    category: "Automation / Backend",
    role: "Full-Stack Developer",
    year: "2026",
    thumbnail: "/projects/household-otp/cover.webp",
    screenshots: [],
    techStack: ["Next.js", "TypeScript", "Cloud Functions", "Firebase", "IMAP"],
    overview:
      "Shared household accounts send verification codes to a single mailbox. This project reads them automatically and shows them to the right family member.",
    problem:
      "Sharing streaming-account logins means someone always has to forward the latest verification email by hand.",
    solution:
      "A Next.js web app handles the interface while a Cloud Functions worker polls the mailbox over IMAP, extracts the code, encrypts it, and exposes it only through strictly guarded Admin SDK access.",
    features: [
      "Automatic OTP extraction from email via IMAP",
      "Web app separated from the background worker",
      "Encrypted storage of sensitive values",
    ],
    highlights: [
      "AES-256-GCM encryption for stored secrets",
      "Strict Firebase Admin SDK access rules; clients never read raw data",
      "Clear separation between the web app (Next.js) and the worker (Cloud Functions)",
    ],
  },
  {
    slug: "mybrand-auth",
    title: "MyBrand Auth (Web Security Demo)",
    tagline: "A defense-in-depth authentication demo with a built-in Security Inspector.",
    category: "Web Security",
    role: "Full-Stack Developer",
    year: "2026",
    thumbnail: "/projects/mybrand-auth/cover.webp",
    screenshots: [],
    techStack: ["Next.js", "TypeScript", "Firebase Auth"],
    overview:
      "A demonstration of layered authentication on the web, showing how each defence works and what it protects against.",
    problem:
      "Client-side-only auth checks are easy to bypass, and the layers that matter are usually invisible.",
    solution:
      "Firebase Auth issues identity, a server-side session cookie carries it, middleware validates every request on the server, and a Security Inspector makes each layer visible.",
    features: [
      "Firebase Authentication sign-in",
      "HttpOnly session cookie",
      "Server-side middleware validation",
      "Security Inspector panel",
    ],
    highlights: [
      "HttpOnly cookies keep session tokens out of reach of client-side scripts",
      "Authorisation is enforced on the server, never trusted from the client",
      "Defense-in-depth: each layer still protects if another fails",
    ],
  },
  {
    slug: "vektorkit-rakitstack",
    title: "VektorKit AI / RakitStack",
    tagline: "AI-assisted SVG kit builder and tech-stack architecture recommender.",
    category: "AI Tools",
    role: "Full-Stack Developer",
    year: "2026",
    thumbnail: "/projects/vektorkit-rakitstack/cover.webp",
    screenshots: [],
    techStack: ["Next.js", "TypeScript", "AI"],
    overview:
      "Two related ideas: VektorKit builds logo and SVG kits with dynamic colour tokens, while RakitStack recommends a six-layer tech-stack architecture for a project.",
    problem:
      "Generated vector graphics are hard to theme safely, and picking a stack across every layer is overwhelming.",
    solution:
      "VektorKit maps SVG fills to colour tokens and sanitises vector output before it is used; RakitStack walks through six architecture layers and recommends a fitting stack for each.",
    features: [
      "Dynamic colour tokens for SVG kits",
      "Vector sanitisation",
      "Six-layer stack recommendations",
    ],
    highlights: [
      "SVG sanitisation removes unsafe markup before rendering",
      "Colour tokens let one kit adopt many brand palettes",
      "Recommendations are structured per architecture layer",
    ],
  },
  {
    slug: "jaya-express-redesign",
    title: "PT. Jaya Express Redesign",
    tagline: "Mobile-first redesign and performance work for a 26-year-old logistics company.",
    category: "Redesign / Performance",
    role: "Front-End Developer",
    year: "2026",
    thumbnail: "/projects/jaya-express-redesign/cover.webp",
    screenshots: [],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    overview:
      "A redesign case study for a logistics and cargo company with more than 26 years in business, focused on speed and on getting customers to shipment tracking quickly.",
    problem:
      "Most visitors arrive on phones to track a parcel, but the old site was slow and buried the tracking form.",
    solution:
      "A mobile-first layout with a performance-tuned build puts the Lacak Resi (track shipment) form in front of visitors immediately.",
    features: [
      "Mobile-first responsive layout",
      "Fast access to Lacak Resi (shipment tracking)",
      "Performance-optimised pages",
    ],
    highlights: [
      "Tracking is reachable from the first screen on mobile",
      "Optimised assets and a lean build for slow connections",
      "Presents the company's long track record clearly",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
