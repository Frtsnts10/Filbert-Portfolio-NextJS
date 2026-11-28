# F-Root Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://f-root.is-a.dev)

**Developer portfolio & digital product storefront — a modular Bento Grid built with Next.js and Tailwind CSS.**

[🌐 Live Demo](https://f-root.is-a.dev) · [🐛 Report Bug](https://github.com/Frtsnts10/Filbert-Portfolio-NextJS/issues)

</div>

---

## ✨ Features

- **Modular Bento Grid** — hero, live Jakarta clock, products, projects, stack marquee, activity heatmap and contact, in one asymmetric responsive grid with a pointer-following spotlight on every card
- **About page (`/about`)** — studies, thesis project, work and internship history, and activities; entries without data show a clear "Coming soon" card until filled in `data/portfolio.ts`
- **Digital product storefront** — filterable product cards with promo prices and external checkout links (Lynk.id, Gumroad, WhatsApp...); products live in `data/portfolio.ts` and entries marked `sample: true` show a "Sample" label with a disabled Buy button
- **Projects page (`/projects`)** — the homepage features the 6 newest projects; every project is on `/projects` with search and a language filter
- **Project modal** — preview screenshot (hand-made from `projectScreenshots`, else an automatic screenshot of the live demo, else GitHub's repo card), details, tech stack, GitHub link and live demo
- **Product drawer** — gallery / what's included / license / price; focus-trapped, keyboard and screen-reader friendly
- **Command palette** — `Ctrl/Cmd + K` to jump to sections, open any project or product, copy the email, toggle theme or UI sounds
- **Dark by default, light on demand** — saved preference, no flash on load
- **Dynamic GitHub data** — projects (with an optional live demo button from each repo's Website field) at build/ISR time, and a real ~90-day public activity heatmap from a cached API route
- **Small 3D hero core** — a procedural React Three Fiber object that pauses off screen; phones get a lighter version, and `prefers-reduced-motion` or no WebGL shows the CSS glow only
- **ISR (Incremental Static Regeneration)** — fast page loads, projects refresh every 10 minutes
- **Analytics** — Vercel Analytics + Speed Insights built-in

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **3D** | [Three.js](https://threejs.org) + [React Three Fiber](https://r3f.docs.pmnd.rs) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev) + [React Icons](https://react-icons.github.io/react-icons/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |
| **Deployment** | [Vercel](https://vercel.com) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+

### 1 — Clone the repository

```bash
git clone https://github.com/Frtsnts10/Filbert-Portfolio-NextJS.git
cd Filbert-Portfolio-NextJS
```

### 2 — Install dependencies

```bash
npm install
```

### 3 — Set up environment variables

No environment variables are required. Optionally copy the example file to set a GitHub token (higher API rate limit):

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `GITHUB_TOKEN` | GitHub PAT for repo fetching (optional, server-only — do not prefix with `NEXT_PUBLIC_`) |

### 4 — Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
├── app/
│   ├── api/github/activity/  # Public GitHub activity for the heatmap (cached)
│   ├── layout.tsx            # Root layout (Geist fonts, theme script, metadata, analytics)
│   └── page.tsx              # Homepage (ISR) -> BentoPage
├── components/
│   ├── bento/                # Grid cards: Hero, Stats, Products, Projects, Stack, Activity, Contact + SpotlightCard
│   ├── three/                # MiniCore (hero 3D object) + loader
│   └── ui/                   # DetailDrawer, CommandPalette, Toast, Marquee, sound bridge
├── data/
│   └── portfolio.ts          # Bio, products, case studies, stack (strongly typed)
├── lib/
│   ├── projects.ts           # Fetches projects from GitHub
│   ├── site.ts               # Contact details (empty values are hidden)
│   └── theme.ts              # Theme store
└── .github/
    ├── dependabot.yml        # Weekly dependency updates
    └── workflows/            # CI and lock file automation
```

Edit your products, case studies and stack in `data/portfolio.ts`, and contact details in `lib/site.ts`.

---

## 🔒 Branch Protection

The `main` branch is protected. All changes must go through a Pull Request with:
- ✅ At least 1 reviewer approval
- ✅ CI (lint + build) passing

See [.github/BRANCH_PROTECTION.md](.github/BRANCH_PROTECTION.md) for the full setup guide.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 📝 Changelog

### v2.0.0
- Removed the admin dashboard, login, and Firebase. The site is now a plain website; projects are fetched straight from GitHub, which fixes projects not appearing on the live site.

### v1.1.0
- Fixed a bug where projects missing an `order_index` field silently disappeared from the homepage (Firestore's `orderBy` excludes documents lacking the ordered field); projects are now sorted client-side after fetching.
- Fixed the GitHub token env var: docs referenced `NEXT_PUBLIC_GITHUB_TOKEN`, but the code reads the server-only `GITHUB_TOKEN` (never prefix a secret with `NEXT_PUBLIC_`, or it leaks into the client bundle).
- Restructured the dashboard from a single-page tab switcher into real routes (`/dashboard`, `/dashboard/projects`, `/dashboard/hero`, etc.), each with its own metadata title and server-fetched data.

### v1.0.1
- Updated `next` to `v16.2.12` to address security vulnerabilities.
- Resolved high-severity npm audit findings.

Copyright © 2026 [Filbert](https://github.com/Frtsnts10)
