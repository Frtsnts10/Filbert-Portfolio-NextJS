# Design System & Visual Adjustments — `f-root` Modular Bento Grid

Dokumen ini mempertahankan identitas visual **Modular Bento Grid** (gaya gelap Linear/Apple) yang sudah ada, dengan serangkaian **penyesuaian kerapian (*layout refinement*)** agar hierarki informasi lebih tajam, tenang, dan konsisten.

---

## 1. Prinsip Penyesuaian (Apa yang Dirapikan?)
1. **Strict Grid Rhythm:** Gunakan grid 12 kolom (`grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4`) dengan tinggi kartu sejajar di tiap baris (`items-stretch`). Hindari kartu yang terlalu tinggi sendirian atau menyisakan ruang kosong janggal.
2. **Calm Visual Hierarchy:** Kurangi kebisingan visual. Maksimal 2–3 baris teks per kartu di beranda; detail teknis mendalam dipindahkan ke `/projects/[slug]`.
3. **Ecosystem Accent Harmony:** Pertahankan basis gelap Linear (`#0A0A0B` / `#141416`), gunakan **Emerald (`#10B981`)** secara konsisten untuk status *live*, *active indicator*, dan aksen jembatan ke Akarcode Studio, dipadukan dengan aksen netral/indigo lembut (`#6366F1`) untuk fokus interaktif.
4. **Real Visuals Over Monograms:** Kartu proyek wajib memprioritaskan *cover screenshot* asli rasio `16:10` dengan efek *subtle zoom* (`group-hover:scale-[1.03]`). Fallback gradien + monogram hanya tampil jika file gambar belum ada.

---

## 2. Design Tokens (Dark-First)

### Color Palette
- **Canvas Background:** `#0A0A0B` (Rich Charcoal)
- **Bento Card Surface:** `#141416`
- **Bento Card Surface (Elevated / Nested):** `#1A1A1E`
- **Border Default:** `rgba(255, 255, 255, 0.08)`
- **Border Hover:** `rgba(255, 255, 255, 0.16)`
- **Text Primary:** `#FAFAFA`
- **Text Secondary:** `#D4D4D8`
- **Text Muted:** `#A1A1AA`
- **Accent Primary (Interactive):** `#6366F1` (Indigo)
- **Accent Ecosystem (Live / Root):** `#10B981` (Emerald)

### Status Badge Tokens (Mono, `text-[11px] uppercase tracking-wider`)
- **`Shipped`:** `bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`
- **`Active / Iterating`:** `bg-amber-500/10 text-amber-400 border border-amber-500/20` (dengan titik indikator kecil)
- **`Case Study`:** `bg-indigo-500/10 text-indigo-300 border border-indigo-500/20`

---

## 3. Tipografi & Spacing
- **Primary Sans:** `Geist Sans` (fallback `Inter`)
  - Hero Headline: `text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]`
  - Section Eyebrow: `font-mono text-xs uppercase tracking-widest text-zinc-500`
  - Section Title: `text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100`
  - Card Title: `text-base sm:text-lg font-semibold text-zinc-100`
  - Body Copy: `text-sm leading-relaxed text-zinc-400`
- **Monospace:** `Geist Mono` — khusus untuk label section (`01 // PROJECTS`), tahun timeline, jam WIB, shortcut `⌘K`, *status badge*, dan *tech stack pills*.
- **Container & Rhythm:**
  - Max width: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`
  - Jarak antar section utama: `space-y-12 md:space-y-16`
  - Padding standar semua Bento card: `p-6` (`rounded-2xl`)

---

## 4. Blueprint Tata Letak per Section

### A. Navbar (Sticky Top, Glass)
- Tinggi `h-14`, `backdrop-blur-md bg-[#0A0A0B]/80 border-b border-white/[0.06]`.
- Kiri: Wordmark mono `f-root` dengan titik hijau kecil.
- Tengah (desktop): `Projects`, `About`, `Contact` (smooth scroll).
- Kanan: Tautan subtle `Akarcode ↗` + tombol pill `⌘K`.

### B. Hero Bento Row (`grid-cols-1 lg:grid-cols-12 gap-4`)
- **Profile Card (`lg:col-span-8`):**
  - Availability pill (`Available for selective projects` + pulsing emerald dot).
  - Headline singkat & 2 baris bio padat.
  - Baris aksi: tombol utama `Copy Email` (dengan feedback toast), tombol sekunder `Explore Work ↓`, dan ikon sosial (GitHub, LinkedIn, Instagram/Threads).
- **Status & Quick Stats Card (`lg:col-span-4`):**
  - Lokasi `Jakarta, ID` + jam live `WIB` (mono).
  - 3 metrik ringkas dalam mini-grid internal: `Focus` (`Next.js · Flutter`), `Flagship` (`6 Curated`), `Studio` (`Akarcode`).

### C. Featured Projects (`#projects`)
- Header section: `01 // FEATURED WORK` + judul `Selected Engineering Projects` + catatan singkat `"6 curated builds — click any card for architecture & screenshots."`
- Grid seragam: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`.
- Anatomi kartu proyek:
  1. Thumbnail `aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.06]`.
  2. Baris judul + *Status Badge* di kanan.
  3. Tagline maksimal 2 baris (`line-clamp-2`).
  4. Footer kartu: maksimal 3 pill *tech stack* (`Geist Mono`) + ikon panah `↗` yang bergeser saat hover.

### D. About, Origin & Stack (`#about`)
- Header section: `02 // ABOUT & LAB` + judul `From Tinkering to Building Systems`.
- 4 Kartu Bento dalam 12 kolom (`gap-4`):
  1. **Bio & Origin (`lg:col-span-7`):** 2 paragraf ringkas (cerita ngoprek HP sejak SD → kuliah IT → membangun sistem sendiri & Akarcode Studio) + 3 pill prinsip (`Build From the Root`, `Security-First`, `Iterative Builder`).
  2. **Journey Timeline (`lg:col-span-5`):** Garis vertikal tipis dengan 4 titik kronologis + label tahun mono.
  3. **Core Tech Stack (`lg:col-span-6`):** 3 baris terstruktur (`Web`, `Mobile`, `Backend & Infra`) — lebih tenang dan mudah dipindai dibanding marquee yang terlalu ramai.
  4. **GitHub Activity / Now Building (`lg:col-span-6`):** Pertahankan heatmap kontribusi GitHub (dengan palet emerald gelap) atau kartu *Currently Iterating* (menampilkan fokus aktif: *AkarSaku* & *Akarcode Studio*).

### E. Bridge & Contact Row (`#contact`)
- **Akarcode Studio Bridge Card (`lg:col-span-7`):**
  - Aksen border emerald tipis (`border-emerald-500/20 hover:border-emerald-500/40`).
  - Eyebrow: `COMMERCIAL STUDIO`
  - Copy: *"Looking for ready-made operational templates or custom web development?"*
  - Tombol CTA: `Visit Akarcode Studio ↗` (`https://akarcodestudio.vercel.app`).
- **Direct Contact Card (`lg:col-span-5`):**
  - Eyebrow: `GET IN TOUCH`
  - Copy singkat + tombol 1-klik `Copy Email` + tautan GitHub/LinkedIn.

### F. Project Showcase (`/projects/[slug]`)
- **Top Nav:** Tombol `← Back to Home` + breadcrumb `projects / <slug>`.
- **Hero Header:** Judul besar, tagline, metadata strip (`Role`, `Year`, `Status`), tech stack pills, dan tombol `Live Demo ↗` / `GitHub ↗`.
- **Media Gallery:** Hero image `aspect-[16/10]` + grid thumbnail `grid-cols-2 md:grid-cols-3 gap-3`. Klik membuka **ImageLightbox** gelap (`bg-black/90 backdrop-blur-sm`) dengan caption dan navigasi keyboard.
- **Case Study Bento Grid:**
  - *Overview & Problem → Solution* (2 kolom berpasangan).
  - *Key Features* & *Architecture / Technical Highlights* (list bersih dengan ikon mono).
- **Bottom Prev/Next:** 2 kartu navigasi berdampingan untuk lanjut ke proyek sebelumnya/berikutnya.
