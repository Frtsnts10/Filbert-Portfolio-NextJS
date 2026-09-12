# F-Root Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://f-root.dev)

**Personal portfolio & CMS — built with Next.js App Router, Firebase, and Tailwind CSS.**

[🌐 Live Demo](https://f-root.is-a.dev) · [📊 Dashboard](https://f-root.is-a.dev/dashboard) · [🐛 Report Bug](https://github.com/Frtsnts10/Filbert-Portfolio-NextJS/issues)

</div>

---

## ✨ Features

- **Dynamic GitHub integration** — fetches live repo data via Octokit
- **Firebase CMS** — full content management via a private admin dashboard
- **Section visibility controls** — toggle any portfolio section on/off from the dashboard
- **Drag-and-drop project ordering** — powered by `@hello-pangea/dnd`
- **Terminal-inspired UI** — glitch effects, scanlines, animated grid background
- **ISR (Incremental Static Regeneration)** — fast page loads with 60-second cache revalidation
- **Analytics** — Vercel Analytics + Speed Insights built-in
- **Profile picture cropper** — upload and crop images directly in the dashboard
- **Fully responsive** — optimized for all screen sizes

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) + [HeroUI](https://heroui.com) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Database / Auth** | [Firebase](https://firebase.google.com) (Firestore + Auth + Storage) |
| **Charts** | [Recharts](https://recharts.org) |
| **Icons** | [Lucide React](https://lucide.dev) + [React Icons](https://react-icons.github.io/react-icons/) |
| **GitHub API** | [Octokit](https://github.com/octokit/octokit.js) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |
| **Deployment** | [Vercel](https://vercel.com) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- A Firebase project (Firestore + Authentication + Storage enabled)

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

Copy the example file and fill in your Firebase credentials:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API Key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase App ID |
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
│   ├── dashboard/            # Admin dashboard (protected route group)
│   │   ├── layout.tsx        # Auth-guarded shell (sidebar nav + sign out)
│   │   ├── page.tsx          # /dashboard            — analytics overview
│   │   ├── projects/         # /dashboard/projects    — GitHub project sync & ordering
│   │   ├── hero/             # /dashboard/hero        — Hero section content
│   │   ├── about/            # /dashboard/about       — About section content
│   │   ├── experience/       # /dashboard/experience  — Experience section content
│   │   ├── language/         # /dashboard/language    — Languages section content
│   │   ├── contact/          # /dashboard/contact     — Contact section content
│   │   └── actions.ts        # Server actions — getProjects, getSections
│   ├── login/            # Firebase auth login page
│   ├── api/              # API routes (GitHub repo/progress, languages)
│   ├── layout.tsx        # Root layout (fonts, metadata, analytics)
│   └── page.tsx          # Homepage (ISR, section rendering)
├── components/
│   ├── sections/         # Public portfolio sections (Hero, About, Experience, …)
│   ├── dashboard/        # Dashboard route components
│   │   ├── DashboardShell.tsx     # Sidebar nav + header + auth guard
│   │   ├── OverviewPanel.tsx      # Analytics overview panel
│   │   ├── ProjectsPanel.tsx      # GitHub sync, drag-reorder, visibility
│   │   ├── SectionEditorPanel.tsx # Generic visibility toggle + save wrapper
│   │   └── editors/               # Per-section content forms (Hero, About, …)
│   ├── layout/           # Navbar
│   └── ui/               # Shared UI (TerminalWindow, Tracker)
├── lib/
│   ├── firebase/         # Firebase client config
│   └── utils/            # Utility functions (image cropping, etc.)
└── .github/
    └── workflows/        # CI and lock file automation
```

Each dashboard section lives at its own URL (e.g. `/dashboard/projects`) instead of a client-side tab switcher, so pages are bookmarkable, share their own metadata title, and fetch their own data server-side.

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

### v1.1.0
- Fixed a bug where projects missing an `order_index` field silently disappeared from the homepage (Firestore's `orderBy` excludes documents lacking the ordered field); projects are now sorted client-side after fetching.
- Fixed the GitHub token env var: docs referenced `NEXT_PUBLIC_GITHUB_TOKEN`, but the code reads the server-only `GITHUB_TOKEN` (never prefix a secret with `NEXT_PUBLIC_`, or it leaks into the client bundle).
- Restructured the dashboard from a single-page tab switcher into real routes (`/dashboard`, `/dashboard/projects`, `/dashboard/hero`, etc.), each with its own metadata title and server-fetched data.

### v1.0.1
- Updated `next` to `v16.2.12` to address security vulnerabilities.
- Resolved high-severity npm audit findings.

Copyright © 2026 [Filbert](https://github.com/Frtsnts10)
