// Semua isi portfolio ada di file ini. Edit di sini, tampilan ikut berubah.
export const profile = {
  name: "Muzhaffar Shadiq",
  short: "Muzhaffar",
  role: "Fullstack Developer",
  tagline: "Dari ide sampai deploy.",
  location: "Jakarta, Indonesia",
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
  short: string; tech: string; color: [string, string, string]; // kartu: latar, teks, teks kecil
  visual: "browser" | "terminal" | "phone" | "checklist";
  flow?: string[]; // ilustrasi alur kalau belum ada screenshot
};

export const projects: Project[] = [
  {
    slug: "dignition-lms",
    visual: "browser",
    image: "/dignition.png",
    short: "Front-end platform belajar (LMS) Dignition.",
    tech: "Next.js",
    color: ["#17150f", "#f4f1e8", "#9c988a"],
    desc: "Front-end platform Learning Management System Dignition (2026).",
    problem: "Menyediakan pengalaman belajar digital yang modern dan mulus.",
    feature: "Antarmuka LMS yang responsif.",
    result: "Peran gw: front-end developer.",
    stack: ["Next.js"],
    demo: "https://dignition.veterantech.id",
  },
  {
    slug: "ticketing-api",
    visual: "terminal",
    flow: ["pesan tiket", "kuota ditahan 15 menit", "maksimal 4 tiket per event", "tiket berkode unik terbit"],
    short: "API tiket event yang tahan oversell.",
    tech: "TypeScript · Fastify · PostgreSQL",
    color: ["#17150f", "#f4f1e8", "#9c988a"],
    desc: "API penjualan tiket event dengan kuota terbatas.",
    problem: "Kuota tidak boleh oversell walau ratusan request datang bersamaan.",
    feature: "Pesanan menahan kuota 15 menit, maksimal 4 tiket per event.",
    result: "Tiket berkode unik, satu pesanan tidak pernah terbit dua kali.",
    stack: ["TypeScript", "Fastify", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "finpro-ticketing-event",
  },
  {
    slug: "nura-app",
    visual: "phone",
    flow: ["scan fisik 3 langkah", "kuesioner sesuai usia", "analisis AI online", "offline: model on-device"],
    short: "Skrining dini stunting di mobile.",
    tech: "React Native · Expo · ONNX",
    color: ["#17150f", "#f4f1e8", "#9c988a"],
    desc: "Aplikasi mobile untuk skrining dini stunting.",
    problem: "Deteksi dini stunting dan malnutrisi pada anak.",
    feature: "Scan fisik 3 langkah dan kuesioner sesuai usia.",
    result: "Analisis AI online, dengan fallback model on-device saat offline.",
    stack: ["React Native", "Expo", "SQLite", "ONNX Runtime"],
    repo: "Nura-App",
  },
  {
    slug: "napascare",
    visual: "checklist",
    flow: ["isi gejala", "cek tanda bahaya", "saran tindak lanjut", "pengingat obat"],
    short: "Prototipe analisis awal keluhan napas.",
    tech: "TypeScript",
    color: ["#17150f", "#f4f1e8", "#9c988a"],
    desc: "Prototipe analisis awal keluhan pernapasan (JOINTS UGM 2026).",
    problem: "Membantu pengguna memahami langkah tindak lanjut keluhan napas.",
    feature: "Skrining gejala, cek tanda bahaya, pengingat obat.",
    result: "Prototipe dengan data sintetis. Bukan alat diagnosis.",
    stack: ["TypeScript"],
    repo: "NafasCare",
  },
];

export const stack: { title: string; desc: string; items: [name: string, role: string][] }[] = [
  {
    title: "languages",
    desc: "Bahasa markup, web, server, dan sistem",
    items: [["HTML", "markup"], ["CSS", "styling"], ["JavaScript", "web"], ["TypeScript", "typed js"], ["PHP", "server-side"], ["Python", "scripting"], ["C", "systems"], ["C#", ".net"]],
  },
  {
    title: "frameworks & libraries",
    desc: "UI web, aplikasi mobile, dan back-end",
    items: [["React", "component ui"], ["Next.js", "fullstack"], ["Tailwind CSS", "utility css"], ["Vite", "build tool"], ["React Native", "mobile"], ["Expo", "mobile kit"], ["Node.js", "runtime"], ["Fastify", "rest api"], ["Hono", "edge api"], ["Laravel", "fullstack"]],
  },
  {
    title: "databases",
    desc: "Penyimpanan data",
    items: [["PostgreSQL", "relational"], ["SQLite", "embedded"], ["Supabase", "backend"], ["Firebase", "backend"]],
  },
  {
    title: "devops & tools",
    desc: "Versi, testing, dan deploy",
    items: [["Git", "versioning"], ["Docker", "containers"], ["GitHub Actions", "ci/cd"], ["Cloudflare", "deploy"], ["Vitest", "testing"]],
  },
  {
    title: "design",
    desc: "Grafis dan materi publikasi",
    items: [["Photoshop", "editing"], ["CorelDRAW", "vector"], ["Canva", "layout"]],
  },
];

export const education = {
  school: "UPN Veteran Jakarta",
  major: "S1 Sistem Informasi",
  period: "Agu 2025 - Mei 2029 (perkiraan)",
  gpa: "3.80/4.00",
};

// Terbaru di atas.
export const experience = [
  { role: "Front-End Developer", org: "Dignition, KSM Veterantech UPNVJ", date: "Apr 2026 — kini" },
  { role: "Staff Program Experience", org: "Lombakan", date: "Apr 2026 — kini" },
  { role: "Vice Project Officer", org: "LDKMM Fakultas Ilmu Komputer", date: "Okt — Nov 2025" },
  { role: "Graphic Designer & Broadcast", org: "Yayasan Taman Qur'an Indonesia", date: "2023 — 2025" },
];
