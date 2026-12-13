# Architecture & Refactoring Map — `f-root`

Dokumen ini menjadi peta perubahan dari kondisi repo saat ini menuju arsitektur target yang lebih rapi.

> **Instruksi untuk Claude (Phase 0):**
> Sebelum menghapus atau mengubah file apa pun, audit seluruh isi `src/` dan lengkapi bagian `[AUTO-FILL BY CLAUDE]` di bawah ini.

---

## 1. Audit Kondisi Eksisting
- **Package Manager:** `[AUTO-FILL BY CLAUDE]`
- **Daftar file di `src/app/`:** `[AUTO-FILL BY CLAUDE]`
- **Daftar komponen di `src/components/`:** `[AUTO-FILL BY CLAUDE]`
- **File data di `src/data/`:** `[AUTO-FILL BY CLAUDE]`

---

## 2. Peta Penghapusan (Delete)
Hapus file/folder berikut jika ada di repo saat ini (pastikan tidak ada import tersisa):
- `src/app/about/` — Digabung ke section `#about` di halaman utama.
- `src/app/projects/page.tsx` — Halaman daftar semua repo GitHub dihapus (pertahankan folder `src/app/projects/[slug]/`).
- Komponen & data *Digital Products* (mis. `ProductCard.tsx`, `ProductsSection.tsx`, array `products` di data) — Dipindahkan konsepnya ke Akarcode Studio.
- Logika *auto-fetch* daftar proyek GitHub di halaman utama (pertahankan *GitHub Activity / Heatmap* jika memang dipakai di `#about`).

---

## 3. Struktur Folder Target
```text
src/
├── app/
│   ├── layout.tsx                    # Font Geist Sans + Mono, metadata SEO, CommandPalette provider
│   ├── globals.css                   # Tailwind v4 tokens & smooth scroll behavior
│   ├── page.tsx                      # Single-page scroll (Hero -> #projects -> #about -> #contact)
│   └── projects/
│       └── [slug]/
│           └── page.tsx              # Static showcase page (generateStaticParams)
├── components/
│   ├── bento/
│   │   ├── SpotlightCard.tsx         # Reusable dark Bento card with mouse-tracking radial glow
│   │   ├── HeroBento.tsx             # Hero profile (8 cols) + Live Jakarta Clock & Stats (4 cols)
│   │   ├── ProjectsSection.tsx       # Section #projects (6 curated flagship cards)
│   │   ├── AboutSection.tsx          # Section #about (4 modular Bento cards)
│   │   └── ContactBridgeSection.tsx  # Section #contact (Akarcode Bridge + Direct Contact)
│   ├── showcase/
│   │   ├── ProjectHero.tsx           # Header studi kasus + Live/GitHub buttons
│   │   ├── ScreenshotGallery.tsx     # Hero screenshot + grid + Lightbox modal
│   │   └── ProjectNav.tsx            # Previous / Next project cards
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky glass navbar + anchor links + Cmd+K trigger
│   │   └── Footer.tsx                # Minimalist footer
│   └── ui/
│       ├── CommandPalette.tsx        # Cmd/Ctrl + K navigation & quick actions
│       ├── StatusBadge.tsx           # Shipped / Active / Case Study mono pills
│       └── Toast.tsx                 # Lightweight copy-email feedback
└── data/
    ├── projects.ts                   # 6 curated flagship projects (strict TypeScript)
    └── about.ts                      # Bio, origin story, timeline, tech stack, links
```

---

## 4. Konvensi Aset Gambar (`public/projects/`)
Simpan screenshot dalam format `.webp` (maksimal ~150–250KB per file) dengan pola:
```text
public/projects/
├── jual-beli-saas/cover.webp
├── akarsaku/cover.webp
├── household-otp/cover.webp
├── mybrand-auth/cover.webp
├── rakitstack/cover.webp
└── jaya-express-redesign/cover.webp
```
**Aturan Fallback Wajib:** Jika file gambar di `public/projects/<slug>/cover.webp` belum tersedia, komponen kartu dan galeri harus otomatis merender *clean geometric dark fallback* (tanpa *broken image icon*).
