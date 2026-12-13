# 6 Curated Flagship Projects — `f-root` (`src/data/projects.ts`)

Seluruh proyek di halaman utama dikunci ke **6 karya terpilih** ini. Tidak ada *auto-fetch* repositori latihan dari GitHub.

---

## TypeScript Schema (`src/data/projects.ts`)
```ts
export type ProjectStatus = 'Shipped' | 'Active / Iterating' | 'Case Study';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface FlagshipProject {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  category: string;
  status: ProjectStatus;
  thumbnail: string; // e.g., "/projects/jual-beli-saas/cover.webp"
  screenshots: ProjectScreenshot[];
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technicalHighlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}
```

---

## Daftar 6 Proyek Flagship

### 1. Jual Beli SaaS (`jual-beli-saas`)
- **Status:** `Active / Iterating`
- **Category:** `SaaS / E-Commerce`
- **Role / Year:** `Full-Stack Developer` · `2025`
- **Tagline:** `Multi-store digital storefront with unified QRIS checkout and seller management dashboard.`
- **Tech Stack:** `Next.js`, `TypeScript`, `Tailwind CSS`, `Firebase`
- **Overview:** Platform etalase *multi-store* untuk produk digital yang menyatukan katalog lintas toko dalam satu alur belanja dan pengelolaan pesanan terpusat.
- **Problem:** Penjual produk digital sering mengelola katalog, bukti transfer, voucher, dan klaim garansi secara manual di banyak chat terpisah.
- **Solution:** Merancang storefront terpadu dengan keranjang satu pembayaran QRIS, unggah bukti bayar, serta dashboard penjual untuk mengelola toko, stok, voucher, dan garansi.
- **Key Features:**
  - Katalog multi-toko dengan pencarian & filter cepat
  - Checkout terpadu dengan QRIS dan verifikasi bukti pembayaran
  - Dashboard penjual untuk manajemen produk, pesanan, voucher, dan klaim garansi
- **Technical Highlights:**
  - Pemisahan data multi-toko yang rapi di Firestore dengan kontrol akses berbasis peran
  - Struktur komponen modular antara etalase publik dan panel manajemen penjual
- **Assets Path:** `public/projects/jual-beli-saas/cover.webp`

---

### 2. AkarSaku (`akarsaku`)
*(Sebelumnya dikenal sebagai Fin-App)*
- **Status:** `Active / Iterating`
- **Category:** `Mobile App / FinTech`
- **Role / Year:** `Mobile & Systems Engineer` · `2025–2026`
- **Tagline:** `Personal finance app featuring Indonesian bank PDF e-statement parsers and daily safe-to-spend tracking.`
- **Tech Stack:** `Flutter`, `Dart`, `Firebase`, `PDF Parsing`
- **Overview:** Aplikasi keuangan pribadi multi-mata uang yang dirancang untuk memangkas friksi pencatatan manual lewat impor otomatis mutasi PDF bank Indonesia.
- **Problem:** Banyak orang berhenti mencatat keuangan karena lelah menginput transaksi satu per satu dari berbagai rekening bank dan dompet digital.
- **Solution:** Membangun 7+ parser mutasi PDF bank Indonesia secara *on-device* dengan layar *staging review* anti-duplikat, perhitungan jatah harian, dan pengamanan 2FA TOTP.
- **Key Features:**
  - Parser otomatis e-statement PDF untuk bank-bank utama di Indonesia
  - Perhitungan *Daily Safe-to-Spend* (Jatah Harian) dan pelacakan komitmen tagihan
  - Dukungan multi-mata uang, Privacy Mode 1-ketuk, dan keamanan 2FA TOTP
- **Technical Highlights:**
  - Pipeline parsing PDF teruji dengan 36+ *unit test* otomatis di CI
  - Desain antarmuka *Clean Frosted Bento* dengan `tabular-nums` untuk presisi angka
- **Assets Path:** `public/projects/akarsaku/cover.webp`

---

### 3. Household OTP Automation (`household-otp`)
- **Status:** `Shipped`
- **Category:** `Automation / Serverless`
- **Role / Year:** `Full-Stack Engineer` · `2025`
- **Tagline:** `Serverless IMAP background worker and encrypted dashboard for secure shared OTP access.`
- **Tech Stack:** `Next.js`, `Firebase Functions`, `IMAP`, `AES-256-GCM`
- **Overview:** Sistem otomatisasi pengambilan kode OTP bersama secara aman tanpa perlu membagikan akses penuh ke akun email utama.
- **Problem:** Berbagi akun layanan bersama sering terhambat oleh permintaan kode verifikasi OTP yang masuk ke satu kotak masuk email pribadi.
- **Solution:** Memisahkan web dashboard Next.js dengan *background worker* Firebase Cloud Functions yang membaca email OTP via IMAP terjadwal dan menyimpannya secara terenkripsi.
- **Key Features:**
  - Pembacaan email OTP otomatis terjadwal melalui IMAP *background worker*
  - Enkripsi kredensial IMAP menggunakan AES-256-GCM di sisi server
  - Dashboard real-time dengan lapisan autentikasi dan proteksi 2FA
- **Technical Highlights:**
  - Pemisahan tanggung jawab ketat antara Next.js frontend dan Cloud Functions worker via Firebase Admin SDK
  - Manajemen masa berlaku kode OTP agar data tidak menumpuk
- **Links:** GitHub `https://github.com/Frtsnts10/Household-OTP-Netflix`
- **Assets Path:** `public/projects/household-otp/cover.webp`

---

### 4. MyBrand Auth (`mybrand-auth`)
- **Status:** `Case Study`
- **Category:** `Web Security / Auth`
- **Role / Year:** `Security & Frontend Engineer` · `2025`
- **Tagline:** `Defense-in-depth web authentication showcase with HttpOnly session cookies and live Security Inspector.`
- **Tech Stack:** `Next.js`, `Firebase Admin`, `Middleware`, `TypeScript`
- **Overview:** Aplikasi demonstrasi arsitektur autentikasi web berlapis untuk membuktikan praktik keamanan sesi modern di luar sekadar penyimpanan token di `localStorage`.
- **Problem:** Banyak aplikasi web modern masih rentan terhadap XSS karena menyimpan token sesi di sisi klien tanpa validasi *server-side* yang konsisten.
- **Solution:** Mengimplementasikan alur *HttpOnly session cookie* berbasis Firebase Admin SDK, proteksi rute melalui Next.js server middleware, serta panel *Security Inspector* untuk menguji status sesi secara transparan.
- **Key Features:**
  - Autentikasi berbasis *HttpOnly, Secure, SameSite* session cookies
  - Proteksi rute terpusat di level *server-side middleware*
  - Panel *Security Inspector* interaktif untuk memverifikasi klaim sesi & status proteksi
- **Technical Highlights:**
  - Meniadakan ketergantungan token klien untuk akses rute terproteksi
  - Pemisahan tegas antara klien Auth dan verifikasi server menggunakan Firebase Admin SDK
- **Assets Path:** `public/projects/mybrand-auth/cover.webp`

---

### 5. RakitStack (`rakitstack`)
- **Status:** `Active / Iterating`
- **Category:** `Developer Tool / Web App`
- **Role / Year:** `Creator & Frontend Engineer` · `2026`
- **Tagline:** `Interactive 6-layer tech stack architecture advisor tailored for Indonesian builders and small teams.`
- **Tech Stack:** `Next.js`, `TypeScript`, `Tailwind CSS`, `Architecture`
- **Overview:** Aplikasi web interaktif yang membantu *developer* dan tim kecil menyusun blueprint *tech stack* 6 lapis secara rasional sesuai skala proyek dan anggaran.
- **Problem:** Banyak tim kecil terjebak *over-engineering* atau memilih stack hanya karena tren tanpa mempertimbangkan biaya operasional dan kemudahan pemeliharaan.
- **Solution:** Menyediakan alur *wizard* terstruktur yang memetakan kebutuhan proyek menjadi rekomendasi arsitektur frontend, backend, database, auth, hosting, dan tooling yang realistis.
- **Key Features:**
  - Wizard interaktif pemetaan kebutuhan proyek & batasan anggaran
  - Generator blueprint arsitektur 6 lapis dengan alasan teknis per pilihan
  - Ringkasan perbandingan trade-off yang mudah dibagikan ke tim
- **Technical Highlights:**
  - Mesin aturan rekomendasi berbasis tipe ketat TypeScript yang mudah diperluas
  - UI responsif dan cepat tanpa ketergantungan backend berat
- **Assets Path:** `public/projects/rakitstack/cover.webp`

---

### 6. PT. Jaya Express Redesign (`jaya-express-redesign`)
- **Status:** `Case Study`
- **Category:** `Web Redesign / Performance`
- **Role / Year:** `UI/UX & Frontend Engineer` · `2025`
- **Tagline:** `Modern mobile-first web redesign for a 26+ year Indonesian logistics and cargo company.`
- **Tech Stack:** `Next.js`, `Tailwind CSS`, `Vercel`, `Performance`
- **Overview:** Studi kasus perancangan ulang antarmuka dan arsitektur informasi website perusahaan ekspedisi logistik agar lebih cepat, jelas, dan ramah pengguna mobile.
- **Problem:** Website logistik konvensional sering lambat di jaringan seluler dan menyulitkan pelanggan menemukan fitur inti seperti Lacak Resi dan layanan pengiriman.
- **Solution:** Merancang ulang struktur halaman dengan pendekatan *mobile-first*, menempatkan akses cepat pelacakan kiriman di atas lipatan layar, dan mengoptimalkan aset dengan Next.js.
- **Key Features:**
  - Akses cepat fitur Lacak Resi dan informasi layanan kargo di Hero Section
  - Arsitektur informasi bersih untuk profil perusahaan, jaringan layanan, dan kontak
  - Optimasi responsivitas penuh untuk perangkat mobile maupun desktop
- **Technical Highlights:**
  - Render statis cepat di Vercel dengan tata letak bersih dan skor performa tinggi
  - Hierarki visual modern yang tetap menjaga kredibilitas perusahaan logistik mapan
- **Links:** Live `https://jaya-express-ekspedisi.vercel.app`
- **Assets Path:** `public/projects/jaya-express-redesign/cover.webp`
