// Logo dari simple-icons (CC0). Hanya dipakai saat build, tidak ikut ke bundle browser.
// Yang tidak tersedia (C#, Photoshop, Canva) tampil sebagai singkatan.
import {
  siCloudflare, siC, siCoreldraw, siCss, siDocker, siExpo, siFastify, siFirebase, siGit, siGithubactions, siHono, siHtml5,
  siJavascript, siLaravel, siNextdotjs, siNodedotjs, siPhp, siPostgresql, siPython, siReact, siSqlite, siSupabase,
  siTailwindcss, siTypescript, siVite, siVitest,
} from "simple-icons";

export const icons: Record<string, { path: string }> = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss, Vite: siVite, "React Native": siReact, Expo: siExpo, "Node.js": siNodedotjs,
  Fastify: siFastify, Hono: siHono, PHP: siPhp, Laravel: siLaravel, Python: siPython, C: siC, PostgreSQL: siPostgresql,
  SQLite: siSqlite, Supabase: siSupabase, Firebase: siFirebase, Git: siGit, Docker: siDocker,
  "GitHub Actions": siGithubactions, Cloudflare: siCloudflare, Vitest: siVitest, CorelDRAW: siCoreldraw,
};
