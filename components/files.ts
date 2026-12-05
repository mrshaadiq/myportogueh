import { experience, projects } from "@/lib/data";

export const files = [
  "README.md",
  "about.ts",
  ...projects.map((p) => `${p.slug}.tsx`),
  ...(experience.length ? ["experience.log"] : []),
  "stack.json",
  "contact.sh",
];
