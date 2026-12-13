# Product Requirements Document (PRD) — Penataan Ulang Portfolio `f-root`

## 1. Latar Belakang & Tujuan
Portofolio `f-root.is-a.dev` perlu ditata ulang agar lebih bersih, fokus, dan mudah dipindai dalam 15–30 detik oleh rekruter maupun klien teknis:
1. **Menghapus friksi navigasi:** Mengubah struktur menjadi **1 halaman utama (*single-page scroll*)** dengan menggabungkan halaman `/about` ke section `#about` berbentuk Bento Grid.
2. **Memurnikan peran sebagai Engineering Portfolio:** Menghapus section *Digital Products* dan menggantinya dengan **1 Bento Bridge Card** menuju `https://akarcodestudio.vercel.app`.
3. **Meningkatkan kualitas kurasi proyek:** Menghapus halaman `/projects` (daftar semua repo GitHub) dan menggantinya dengan **tepat 6 proyek flagship** ber-screenshot asli yang masing-masing membuka halaman studi kasus khusus di `/projects/[slug]`.
4. **Memasukkan identitas autentik:** Menampilkan *origin story* (dari kebiasaan ngoprek HP sejak SD hingga kuliah IT dan membangun sistem sendiri) secara ringkas dan jujur di `#about`, serta status proyek yang transparan (`Shipped` vs `Active / Iterating`).

---

## 2. Ruang Lingkup (Scope)

### In-Scope (Dikerjakan)
- **Cleanup Rute & Komponen Lama:**
  - Hapus section *Digital Products*, data produk, serta menu `Products` di Navbar dan Command Palette (`Cmd/Ctrl + K`).
  - Hapus rute `/about` dan `/projects` (halaman daftar semua repo).
  - Hapus tombol `"View all projects (18) ->"` dan logika *auto-fetch* daftar proyek dari GitHub API di halaman utama.
- **Penataan Ulang Halaman Utama (Single-Page Scroll):**
  - **Navbar (Sticky):** Brand `f-root`, tautan anchor (`Projects`, `About`, `Contact`), tautan eksternal halus `Akarcode ↗`, dan tombol trigger `⌘K`.
  - **Row 1 — Hero & Live Status:** Kartu Hero (8 kolom) + Kartu Status/Lokasi Jakarta WIB & Quick Metrics (4 kolom).
  - **Row 2 — Featured Projects (`#projects`):** Grid simetris berisi tepat **6 kartu proyek flagship** dengan *cover screenshot* 16:10, *status badge*, tag stack, dan navigasi ke `/projects/[slug]`.
  - **Row 3 — About, Origin & Stack (`#about`):** 4 kartu Bento modular (*Bio & Origin*, *Journey Timeline*, *Core Tech Stack*, *GitHub Activity / Currently Building*).
  - **Row 4 — Bridge & Contact (`#contact`):** 1 kartu jembatan ke Akarcode Studio + 1 kartu Kontak Cepat (Copy Email + Toast + Social Links).
- **Halaman Studi Kasus Khusus (`/projects/[slug]`):**
  - Hero header (Back to Home, judul, tagline, role, year, status badge, tech stack, tombol Live Demo & GitHub).
  - Hero screenshot + galeri interaktif dengan **Lightbox Modal** (dukungan tombol `Esc`, panah kiri/kanan, dan caption).
  - Blok studi kasus terstruktur: *Overview*, *Problem → Solution*, *Key Features*, *Architecture & Technical Highlights*.
  - Navigasi bawah **Previous Project ←** dan **Next Project →**.
- **Command Palette (`Cmd/Ctrl + K`):**
  - Jump ke section (`#projects`, `#about`, `#contact`).
  - Langsung buka salah satu dari 6 studi kasus `/projects/[slug]`.
  - Aksi cepat: *Copy Email*, *Visit Akarcode Studio ↗*, *Open GitHub*.

### Out-of-Scope (Tidak Dikerjakan)
- Tidak membuat fitur keranjang belanja, harga produk, atau checkout di `f-root`.
- Tidak membangun CMS/Admin panel di repo `f-root` (seluruh data dikelola bersih lewat file TypeScript di `src/data/`).

---

## 3. Kriteria Selesai (Acceptance Criteria)
- [ ] Rute `/about` dan `/projects` sudah dihapus bersih tanpa meninggalkan *broken link* di Navbar, Hero, Footer, maupun `Cmd+K`.
- [ ] Section *Digital Products* tidak ada lagi; digantikan 1 Bento Bridge Card ke `https://akarcodestudio.vercel.app`.
- [ ] Beranda menampilkan tepat 6 proyek dari `src/data/projects.ts` dengan tinggi kartu seragam dan fallback gambar rapi jika screenshot belum tersedia.
- [ ] Seluruh 6 halaman `/projects/[slug]` ter-render statis (`generateStaticParams`) lengkap dengan Lightbox galeri dan navigasi Prev/Next.
- [ ] Section `#about` memiliki `scroll-mt-24` sehingga judul tidak tertutup sticky navbar saat diklik.
- [ ] Responsif di mobile (375px), tablet (768px), dan desktop (1280px+) tanpa *horizontal overflow*.
- [ ] `npm run lint` dan `npm run build` lolos dengan nol error TypeScript.
