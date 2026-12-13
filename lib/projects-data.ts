export type ProjectStatus = 'Shipped' | 'Active / Iterating' | 'Case Study';

export interface FlagshipProject {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  category: string;
  status: ProjectStatus;
  thumbnail: string;
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technicalHighlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'jual-beli-saas',
    title: 'Jual Beli SaaS',
    tagline: 'Multi-store digital storefront with unified QRIS checkout and seller management dashboard.',
    role: 'Full-Stack Developer',
    year: '2025',
    category: 'SaaS / E-Commerce',
    status: 'Active / Iterating',
    thumbnail: '/projects/jual-beli-saas/cover.webp',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    overview: 'Platform etalase multi-store untuk produk digital yang menyatukan katalog lintas toko dalam satu alur belanja dan pengelolaan pesanan terpusat.',
    problem: 'Penjual produk digital sering mengelola katalog, bukti transfer, voucher, dan klaim garansi secara manual di banyak chat terpisah.',
    solution: 'Merancang storefront terpadu dengan keranjang satu pembayaran QRIS, unggah bukti bayar, serta dashboard penjual untuk mengelola toko, stok, voucher, dan garansi.',
    features: [
      'Katalog multi-toko dengan pencarian & filter cepat',
      'Checkout terpadu dengan QRIS dan verifikasi bukti pembayaran',
      'Dashboard penjual untuk manajemen produk, pesanan, voucher, dan klaim garansi',
    ],
    technicalHighlights: [
      'Pemisahan data multi-toko yang rapi di Firestore dengan kontrol akses berbasis peran',
      'Struktur komponen modular antara etalase publik dan panel manajemen penjual',
    ],
  },
  {
    slug: 'akarsaku',
    title: 'AkarSaku',
    tagline: 'Personal finance app featuring Indonesian bank PDF e-statement parsers and daily safe-to-spend tracking.',
    role: 'Mobile & Systems Engineer',
    year: '2025–2026',
    category: 'Mobile App / FinTech',
    status: 'Active / Iterating',
    thumbnail: '/projects/akarsaku/cover.webp',
    techStack: ['Flutter', 'Dart', 'Firebase', 'PDF Parsing'],
    overview: 'Aplikasi keuangan pribadi multi-mata uang yang dirancang untuk memangkas friksi pencatatan manual lewat impor otomatis mutasi PDF bank Indonesia.',
    problem: 'Banyak orang berhenti mencatat keuangan karena lelah menginput transaksi satu per satu dari berbagai rekening bank dan dompet digital.',
    solution: 'Membangun 7+ parser mutasi PDF bank Indonesia secara on-device dengan layar staging review anti-duplikat, perhitungan jatah harian, dan pengamanan 2FA TOTP.',
    features: [
      'Parser otomatis e-statement PDF untuk bank-bank utama di Indonesia',
      'Perhitungan Daily Safe-to-Spend (Jatah Harian) dan pelacakan komitmen tagihan',
      'Dukungan multi-mata uang, Privacy Mode 1-ketuk, dan keamanan 2FA TOTP',
    ],
    technicalHighlights: [
      'Pipeline parsing PDF teruji dengan 36+ unit test otomatis di CI',
      'Desain antarmuka Clean Frosted Bento dengan tabular-nums untuk presisi angka',
    ],
  },
  {
    slug: 'household-otp',
    title: 'Household OTP Automation',
    tagline: 'Serverless IMAP background worker and encrypted dashboard for secure shared OTP access.',
    role: 'Full-Stack Engineer',
    year: '2025',
    category: 'Automation / Serverless',
    status: 'Shipped',
    thumbnail: '/projects/household-otp/cover.webp',
    techStack: ['Next.js', 'Firebase Functions', 'IMAP', 'AES-256-GCM'],
    overview: 'Sistem otomatisasi pengambilan kode OTP bersama secara aman tanpa perlu membagikan akses penuh ke akun email utama.',
    problem: 'Berbagi akun layanan bersama sering terhambat oleh permintaan kode verifikasi OTP yang masuk ke satu kotak masuk email pribadi.',
    solution: 'Memisahkan web dashboard Next.js dengan background worker Firebase Cloud Functions yang membaca email OTP via IMAP terjadwal dan menyimpannya secara terenkripsi.',
    features: [
      'Pembacaan email OTP otomatis terjadwal melalui IMAP background worker',
      'Enkripsi kredensial IMAP menggunakan AES-256-GCM di sisi server',
      'Dashboard real-time dengan lapisan autentikasi dan proteksi 2FA',
    ],
    technicalHighlights: [
      'Pemisahan tanggung jawab ketat antara Next.js frontend dan Cloud Functions worker via Firebase Admin SDK',
      'Manajemen masa berlaku kode OTP agar data tidak menumpuk',
    ],
    githubUrl: 'https://github.com/Frtsnts10/Household-OTP-Netflix',
  },
  {
    slug: 'mybrand-auth',
    title: 'MyBrand Auth',
    tagline: 'Defense-in-depth web authentication showcase with HttpOnly session cookies and live Security Inspector.',
    role: 'Security & Frontend Engineer',
    year: '2025',
    category: 'Web Security / Auth',
    status: 'Case Study',
    thumbnail: '/projects/mybrand-auth/cover.webp',
    techStack: ['Next.js', 'Firebase Admin', 'Middleware', 'TypeScript'],
    overview: 'Aplikasi demonstrasi arsitektur autentikasi web berlapis untuk membuktikan praktik keamanan sesi modern di luar sekadar penyimpanan token di localStorage.',
    problem: 'Banyak aplikasi web modern masih rentan terhadap XSS karena menyimpan token sesi di sisi klien tanpa validasi server-side yang konsisten.',
    solution: 'Mengimplementasikan alur HttpOnly session cookie berbasis Firebase Admin SDK, proteksi rute melalui Next.js server middleware, serta panel Security Inspector untuk menguji status sesi secara transparan.',
    features: [
      'Autentikasi berbasis HttpOnly, Secure, SameSite session cookies',
      'Proteksi rute terpusat di level server-side middleware',
      'Panel Security Inspector interaktif untuk memverifikasi klaim sesi & status proteksi',
    ],
    technicalHighlights: [
      'Meniadakan ketergantungan token klien untuk akses rute terproteksi',
      'Pemisahan tegas antara klien Auth dan verifikasi server menggunakan Firebase Admin SDK',
    ],
  },
  {
    slug: 'rakitstack',
    title: 'RakitStack',
    tagline: 'Interactive 6-layer tech stack architecture advisor tailored for Indonesian builders and small teams.',
    role: 'Creator & Frontend Engineer',
    year: '2026',
    category: 'Developer Tool / Web App',
    status: 'Active / Iterating',
    thumbnail: '/projects/rakitstack/cover.webp',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Architecture'],
    overview: 'Aplikasi web interaktif yang membantu developer dan tim kecil menyusun blueprint tech stack 6 lapis secara rasional sesuai skala proyek dan anggaran.',
    problem: 'Banyak tim kecil terjebak over-engineering atau memilih stack hanya karena tren tanpa mempertimbangkan biaya operasional dan kemudahan pemeliharaan.',
    solution: 'Menyediakan alur wizard terstruktur yang memetakan kebutuhan proyek menjadi rekomendasi arsitektur frontend, backend, database, auth, hosting, dan tooling yang realistis.',
    features: [
      'Wizard interaktif pemetaan kebutuhan proyek & batasan anggaran',
      'Generator blueprint arsitektur 6 lapis dengan alasan teknis per pilihan',
      'Ringkasan perbandingan trade-off yang mudah dibagikan ke tim',
    ],
    technicalHighlights: [
      'Mesin aturan rekomendasi berbasis tipe ketat TypeScript yang mudah diperluas',
      'UI responsif dan cepat tanpa ketergantungan backend berat',
    ],
  },
  {
    slug: 'jaya-express-redesign',
    title: 'PT. Jaya Express Redesign',
    tagline: 'Modern mobile-first web redesign for a 26+ year Indonesian logistics and cargo company.',
    role: 'UI/UX & Frontend Engineer',
    year: '2025',
    category: 'Web Redesign / Performance',
    status: 'Case Study',
    thumbnail: '/projects/jaya-express-redesign/cover.webp',
    techStack: ['Next.js', 'Tailwind CSS', 'Vercel', 'Performance'],
    overview: 'Studi kasus perancangan ulang antarmuka dan arsitektur informasi website perusahaan ekspedisi logistik agar lebih cepat, jelas, dan ramah pengguna mobile.',
    problem: 'Website logistik konvensional sering lambat di jaringan seluler dan menyulitkan pelanggan menemukan fitur inti seperti Lacak Resi dan layanan pengiriman.',
    solution: 'Merancang ulang struktur halaman dengan pendekatan mobile-first, menempatkan akses cepat pelacakan kiriman di atas lipatan layar, dan mengoptimalkan aset dengan Next.js.',
    features: [
      'Akses cepat fitur Lacak Resi dan informasi layanan kargo di Hero Section',
      'Arsitektur informasi bersih untuk profil perusahaan, jaringan layanan, dan kontak',
      'Optimasi responsivitas penuh untuk perangkat mobile maupun desktop',
    ],
    technicalHighlights: [
      'Render statis cepat di Vercel dengan tata letak bersih dan skor performa tinggi',
      'Hierarki visual modern yang tetap menjaga kredibilitas perusahaan logistik mapan',
    ],
    liveUrl: 'https://jaya-express-ekspedisi.vercel.app',
  },
];

export function getProjectBySlug(slug: string): FlagshipProject | undefined {
  return FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: FlagshipProject | null;
  next: FlagshipProject | null;
} {
  const idx = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? FLAGSHIP_PROJECTS[idx - 1] : null,
    next: idx < FLAGSHIP_PROJECTS.length - 1 ? FLAGSHIP_PROJECTS[idx + 1] : null,
  };
}
