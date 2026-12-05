// Semua isi portfolio ada di file ini. Edit di sini, tampilan ikut berubah.
export const profile = {
  name: "Muzhaffar Shadiq",
  short: "Muzhaffar",
  role: "Software Developer",
  tagline: "Dari ide sampai deploy.",
  location: "Jakarta, Indonesia",
  openToWork: true,
  github: "mrshaadiq",
  linkedin: "muzhaffar-shadiq12",
  instagram: "mr.shaadiq",
  email: "tqimuzhaffarshadiq@gmail.com", // isi kalau mau tampil
  resumeUrl: "", // mis. "/resume.pdf" (taruh file di folder public/)
  avatar: "https://avatars.githubusercontent.com/u/173233908?v=4",
};

export type Project = {
  slug: string; desc: string; problem: string; feature: string; result: string;
  stack: string[]; repo?: string;
  demo?: string; image?: string; // image: path di folder public/
};

export const projects: Project[] = [
  {
    slug: "dignition-lms",
    desc: "Front-end platform Learning Management System Dignition (2026).",
    problem: "Menyediakan pengalaman belajar digital yang modern dan mulus.",
    feature: "Antarmuka LMS yang responsif.",
    result: "Peran gw: front-end developer.",
    stack: ["Next.js"],
    demo: "https://dignition.veterantech.id",
  },
  {
    slug: "ticketing-api",
    desc: "API penjualan tiket event dengan kuota terbatas.",
    problem: "Kuota tidak boleh oversell walau ratusan request datang bersamaan.",
    feature: "Pesanan menahan kuota 15 menit, maksimal 4 tiket per event.",
    result: "Tiket berkode unik, satu pesanan tidak pernah terbit dua kali.",
    stack: ["TypeScript", "Fastify", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "finpro-ticketing-event",
  },
  {
    slug: "nura-app",
    desc: "Aplikasi mobile untuk skrining dini stunting.",
    problem: "Deteksi dini stunting dan malnutrisi pada anak.",
    feature: "Scan fisik 3 langkah dan kuesioner sesuai usia.",
    result: "Analisis AI online, dengan fallback model on-device saat offline.",
    stack: ["React Native", "Expo", "SQLite", "ONNX Runtime"],
    repo: "Nura-App",
  },
  {
    slug: "napascare",
    desc: "Prototipe analisis awal keluhan pernapasan (JOINTS UGM 2026).",
    problem: "Membantu pengguna memahami langkah tindak lanjut keluhan napas.",
    feature: "Skrining gejala, cek tanda bahaya, pengingat obat.",
    result: "Prototipe dengan data sintetis. Bukan alat diagnosis.",
    stack: ["TypeScript"],
    repo: "NafasCare",
  },
];

export const stack: Record<string, string[]> = {
  frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  languages: ["TypeScript", "C"],
  backend: ["Node.js", "Fastify"],
  data: ["PostgreSQL", "SQLite", "Supabase"],
  tools: ["Docker", "GitHub Actions", "Expo", "VS Code"],
  design: ["Photoshop", "CorelDRAW", "Canva"],
};

export const education = {
  school: "UPN Veteran Jakarta",
  major: "S1 Sistem Informasi",
  period: "Agu 2025 - Mei 2029 (perkiraan)",
  gpa: "3.80/4.00",
};

// Kosong = experience.log disembunyikan. Terbaru di atas.
export const experience: { hash: string; role: string; org: string; date: string; notes: string[] }[] = [
  {
    hash: "a1f9c3e", role: "Front-End Developer", org: "Dignition (KSM Veterantech UPNVJ)", date: "Apr 2026 - sekarang",
    notes: ["Membangun UI website Dignition yang responsif dari desain UI/UX", "Integrasi data dan API bersama tim back-end", "Maintenance dan perbaikan bug visual"],
  },
  {
    hash: "9c4e81b", role: "Staff Program Experience", org: "Lombakan", date: "Apr 2026 - sekarang",
    notes: ["Merancang learning journey dan timeline mentoring persiapan lomba nasional", "Memantau progres peserta dan mengelola feedback"],
  },
  {
    hash: "7b2d0a4", role: "Staff Perlengkapan", org: "Tech For Society 2026", date: "Apr 2026 - Mei 2026",
    notes: ["Mengelola logistik, inventaris, dan mitigasi risiko teknis"],
  },
  {
    hash: "5e07fd2", role: "Freelance Data Entry", org: "PT Maheer Travelindo Pesona Wisata", date: "Jan 2026 - Feb 2026",
    notes: ["Input dan validasi data perjalanan jamaah haji dan umrah"],
  },
  {
    hash: "3a9b6c1", role: "Vice Project Officer", org: "LDKMM Fakultas Ilmu Komputer", date: "Okt 2025 - Nov 2025",
    notes: ["Mengoordinasi divisi dan jalannya acara bersama Project Officer"],
  },
  {
    hash: "1d8f5a0", role: "Graphic Designer & Broadcast Production", org: "Yayasan Taman Qur'an Indonesia", date: "Jul 2023 - Mei 2025",
    notes: ["Mendesain materi publikasi dan menjaga identitas visual", "Dokumentasi kamera dan live streaming"],
  },
];
