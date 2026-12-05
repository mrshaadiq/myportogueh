"use client";
import { useEffect, useRef, useState } from "react";
import { education, experience, profile, projects, stack } from "@/lib/data";

type Line = { cmd?: string; out: string[] };
const quick = ["whoami", "projects", "stack", "contact"];

function run(input: string): string[] {
  const [cmd, arg] = input.toLowerCase().split(/\s+/);
  switch (cmd) {
    case "help":
      return ["whoami      siapa gw", "projects    daftar project", "open <nama> buka project", "stack       teknologi", "experience  pengalaman", "contact     cara menghubungi", "clear       bersihkan layar"];
    case "whoami":
      return [`${profile.name}, ${profile.role.toLowerCase()} di ${profile.location}.`, `${education.major}, ${education.school}.`];
    case "projects":
      return projects.map((p) => `${p.slug.padEnd(15)}${p.tech}`);
    case "open": {
      const p = projects.find((x) => x.slug === arg);
      if (!p) return [`project tidak ditemukan. coba: ${projects.map((x) => x.slug).join(", ")}`];
      window.open(p.demo ?? `https://github.com/${profile.github}/${p.repo}`, "_blank", "noopener");
      return [`membuka ${p.slug}...`];
    }
    case "stack":
      return stack.map((g) => `${g.title}: ${g.items.map(([n]) => n).join(", ")}`);
    case "experience":
      return experience.map((e) => `${e.date}  ${e.role}, ${e.org}`);
    case "contact":
      return [`email      ${profile.email}`, `github     ${profile.github}`, `linkedin   ${profile.linkedin}`, `instagram  ${profile.instagram}`];
    default:
      return [`perintah tidak dikenal: ${cmd}. ketik help.`];
  }
}

export default function Shell() {
  const [lines, setLines] = useState<Line[]>([{ cmd: "whoami", out: run("whoami") }]);
  const [value, setValue] = useState("");
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const submit = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    setValue("");
    if (cmd.toLowerCase() === "clear") return setLines([]);
    const out = run(cmd);
    setLines((prev) => [...prev, { cmd, out }]);
  };

  return (
    <div className="shell">
      <div className="screen" ref={screen} role="log" tabIndex={0} aria-label="Hasil terminal">
        {lines.map((l, i) => (
          <div key={i}>
            {l.cmd && <p className="cmd">$ {l.cmd}</p>}
            {l.out.map((o, j) => <p key={j}>{o}</p>)}
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); submit(value); }}>
        <span aria-hidden="true">$</span>
        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="ketik help" aria-label="Perintah terminal" autoComplete="off" autoCapitalize="off" spellCheck={false} />
      </form>
      <div className="quick">
        {["help", ...quick].map((q) => <button key={q} type="button" onClick={() => submit(q)}>{q}</button>)}
      </div>
    </div>
  );
}
