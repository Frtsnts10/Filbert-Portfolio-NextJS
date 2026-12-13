# Execution Plan & Checklist — Refactor & Penataan Ulang `f-root`

Eksekusi secara berurutan dari **Phase 0 sampai Phase 4**. Verifikasi setiap fase sebelum lanjut agar tidak ada regresi atau *broken import*.

---

## Phase 0: Audit Codebase Eksisting
- [ ] Baca `CLAUDE.md` dan seluruh file di folder `/docs`.
- [ ] Inspeksi `package.json`, `src/app/`, `src/components/`, dan `src/data/`.
- [ ] Lengkapi bagian `[AUTO-FILL BY CLAUDE]` pada `docs/architecture.md`.
- [ ] Daftar secara eksplisit file yang akan dihapus, dimodifikasi, dan dibuat.

## Phase 1: Cleanup & Layer Data
- [ ] Hapus rute `/about` dan `/projects` (daftar semua repo), serta hapus komponen/data *Digital Products*.
- [ ] Bersihkan referensi `Products`, `/about`, dan `/projects` dari `Navbar.tsx` dan `CommandPalette.tsx`.
- [ ] Buat `src/data/projects.ts` berisi 6 proyek flagship dari `docs/projects.md` lengkap dengan helper `getProjectBySlug()` dan `getAdjacentProjects()`.
- [ ] Buat `src/data/about.ts` berisi bio, *origin story*, timeline perjalanan, *core tech stack*, dan link sosial dari `docs/about.md`.

## Phase 2: Penyesuaian Design System & Komponen Bento
- [ ] Rapikan `SpotlightCard.tsx` dan token warna/spacing di `globals.css` sesuai `docs/design.md` (radius `rounded-2xl`, padding `p-6`, border halus, smooth scroll).
- [ ] Buat/perbarui `StatusBadge.tsx` (`Shipped`, `Active / Iterating`, `Case Study`).
- [ ] Rapikan `Navbar.tsx` (anchor links `Projects`, `About`, `Contact`, link eksternal `Akarcode ↗`, trigger `⌘K`).
- [ ] Bangun/rapikan 4 blok Bento utama di halaman beranda:
  - [ ] `HeroBento.tsx` (8 cols Hero + 4 cols Live Clock WIB & Stats).
  - [ ] `ProjectsSection.tsx` (`#projects`, grid 6 kartu simetris dengan cover 16:10 + fallback aman).
  - [ ] `AboutSection.tsx` (`#about`, `scroll-mt-24`, 4 kartu Bento: Bio & Origin, Timeline, Categorized Tech Stack, GitHub Activity / Currently Iterating).
  - [ ] `ContactBridgeSection.tsx` (`#contact`, Akarcode Studio Bridge Card + Direct Contact Copy Email).

## Phase 3: Halaman Studi Kasus (`/projects/[slug]`) & Command Palette
- [ ] Bangun `src/app/projects/[slug]/page.tsx` dengan `generateStaticParams()` dan `generateMetadata()` dinamis per proyek.
- [ ] Implementasikan `ScreenshotGallery.tsx` lengkap dengan **Lightbox Modal** (klik zoom, tombol `Esc`, panah kiri/kanan, caption).
- [ ] Implementasikan blok studi kasus (*Overview*, *Problem → Solution*, *Key Features*, *Technical Highlights*) dan `ProjectNav.tsx` (*Prev / Next project*).
- [ ] Perbarui `CommandPalette.tsx` (`Cmd/Ctrl + K`) agar terhubung ke `#projects`, `#about`, `#contact`, seluruh 6 rute `/projects/[slug]`, *Copy Email*, dan *Visit Akarcode Studio ↗*.

## Phase 4: Verifikasi, Polish & Build
- [ ] Uji responsivitas di mobile (375px), tablet (768px), dan desktop (1280px+); pastikan tinggi kartu Bento sejajar rapi di tiap baris.
- [ ] Uji semua navigasi: anchor smooth-scroll, klik 6 kartu ke `/projects/[slug]`, Lightbox keyboard controls, Copy Email toast, dan link eksternal `akarcodestudio.vercel.app`.
- [ ] Jalankan `npm run lint` dan selesaikan seluruh error/warning.
- [ ] Jalankan `npm run build` dan pastikan 6 rute `/projects/[slug]` ter-generate statis tanpa error TypeScript.
