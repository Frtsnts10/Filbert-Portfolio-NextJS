# CLAUDE.md — f-root Personal Tech Portfolio (`f-root.is-a.dev`)

File ini adalah instruksi utama untuk Claude Code saat menata ulang dan memperbarui portofolio teknis **f-root** (`f-root.is-a.dev`). Baca file ini beserta seluruh dokumentasi di folder `/docs` sebelum mengubah atau menghapus kode apa pun.

## 1. Ringkasan Proyek & Posisi Ekosistem
- **Website:** `f-root.is-a.dev` — Personal Tech Portfolio & Engineering Lab milik Filbert.
- **Target Audiens:** Rekruter, kolaborator developer, dan klien teknis yang ingin melihat kedalaman *engineering*, arsitektur sistem, serta cara berpikir sebagai *builder*.
- **Pemisahan Peran dengan Akarcode Studio (`akarcodestudio.vercel.app`):**
  - `f-root` **bukan** toko atau etalase jualan. Tidak ada section *Digital Products* di sini.
  - Pengunjung yang mencari produk digital siap pakai atau jasa *custom* diarahkan lewat **1 Bento Bridge Card** menuju `https://akarcodestudio.vercel.app`.
- **Arsitektur Navigasi:** **Single-page scroll** (`Hero` → `#projects` → `#about` → `#contact`) dengan satu-satunya sub-halaman berupa studi kasus proyek di **`/projects/[slug]`**.

## 2. Tech Stack & Lingkungan
- **Framework:** Next.js (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion (animasi halus, fungsional, hormati `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Deployment:** Vercel

## 3. Referensi Dokumentasi Wajib (`/docs`)
Baca seluruh dokumen berikut sebelum eksekusi:
1. `@docs/architecture.md` — Peta repo eksisting, daftar rute yang dihapus/ditambah, dan struktur folder target.
2. `@docs/prd.md` — Spesifikasi fungsional, alur halaman tunggal, showcase `/projects/[slug]`, dan *Acceptance Criteria*.
3. `@docs/design.md` — Sistem desain *Modular Bento Grid* (Linear/Apple dark style) beserta penyesuaian kerapian grid, tipografi, dan aksen warna.
4. `@docs/about.md` — Narasi personal (*origin story* ngoprek sejak SD hingga membangun sistem sendiri), *timeline*, dan *tech stack*.
5. `@docs/projects.md` — 6 proyek *flagship* kurasi manual lengkap dengan skema TypeScript dan isi studi kasus.
6. `@docs/plan.md` — Checklist eksekusi bertahap (Phase 0 sampai Phase 4).

## 4. Aturan Teknis & Guardrails
- **Audit Dulu:** Inspeksi `package.json`, struktur folder `src/`, dan komponen eksisting sebelum mengedit atau menghapus file.
- **Kunci 6 Proyek Kurasi:** Jangan lagi melakukan *auto-fetch* repositori terbaru GitHub ke halaman utama agar repo latihan tidak ikut tampil. Gunakan data terpusat di `src/data/projects.ts`.
- **Jaga Estetika & Kerapian Grid:** Semua kartu Bento wajib memakai `SpotlightCard`, sudut seragam (`rounded-2xl`), padding seragam (`p-6`), dan jarak seragam (`gap-4`). Hindari *layout* timpang atau kartu yang penuh tembok teks.
- **Statis & Cepat:** Gunakan `generateStaticParams()` di `src/app/projects/[slug]/page.tsx` agar 6 halaman studi kasus di-*pre-render* secara statis.
- **Tanpa Asosiasi Eksternal:** Jangan menyertakan nama perusahaan atau afiliasi tempat kerja lain.
- **Verifikasi Wajib:** Jalankan `npm run lint` dan `npm run build` di akhir setiap fase untuk memastikan nol error TypeScript dan build bersih.

## 5. Cara Eksekusi
Ikuti urutan **Phase 0 sampai Phase 4** di `@docs/plan.md`. Laporkan file yang akan dihapus, dimodifikasi, dan dibuat di setiap fase sebelum lanjut ke fase berikutnya.
