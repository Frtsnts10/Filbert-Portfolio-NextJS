# F-Root Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://f-root.is-a.dev)

**Personal portfolio website — Next.js, Three.js and GSAP scroll storytelling.**

[🌐 Live Demo](https://f-root.is-a.dev) · [🐛 Report Bug](https://github.com/Frtsnts10/Filbert-Portfolio-NextJS/issues)

</div>

---

## ✨ Features

- **Scroll storytelling in 3D** — a procedural "cybernetic core" and a GPU particle field change pose chapter by chapter (React Three Fiber + GSAP ScrollTrigger)
- **Adaptive performance** — phones and weak devices get a lighter scene; `prefers-reduced-motion` or no WebGL falls back to a static CSS background
- **Dynamic GitHub integration** — projects are fetched from your public GitHub repos at build/ISR time, with an optional live demo button from each repo's Website field
- **Now Building** — open pull requests and issues from recent repos, served by a cached API route
- **Optional UI sounds** — synthesized Web Audio hover/click sounds, off by default with a navbar toggle
- **ISR (Incremental Static Regeneration)** — fast page loads, projects refresh every 10 minutes
- **Analytics** — Vercel Analytics + Speed Insights built-in
- **Fully responsive** — optimized for all screen sizes

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **3D** | [Three.js](https://threejs.org) + [React Three Fiber](https://r3f.docs.pmnd.rs) (+ postprocessing) |
| **Animations** | [GSAP](https://gsap.com) ScrollTrigger + [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev) + [React Icons](https://react-icons.github.io/react-icons/) |
| **GitHub API** | [Octokit](https://github.com/octokit/octokit.js) |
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
│   ├── api/              # API routes (GitHub progress, languages), both cached
│   ├── layout.tsx        # Root layout (fonts, metadata, 3D scene, analytics)
│   └── page.tsx          # Homepage (ISR)
├── components/
│   ├── sections/         # Chapters: Hero, About, Services, Works, Experience, Stack, Building, FAQ, Contact
│   ├── three/            # WebGL scene: CyberCore, Ambient particles, loader
│   ├── layout/           # Navbar
│   └── ui/               # Shared UI (Chapter, Words, Tilt, Marquee, sound bridge)
├── lib/
│   ├── projects.ts       # Fetches projects from GitHub
│   ├── site.ts           # Contact details (empty values are hidden)
│   ├── scenePresets.ts   # 3D pose per chapter
│   └── useStoryScroll.ts # GSAP pin/scrub helpers
└── .github/
    ├── dependabot.yml    # Weekly dependency updates
    └── workflows/        # CI and lock file automation
```

Content (hero, about, experience, …) lives directly in `components/sections/*`; contact details are in `lib/site.ts`.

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
