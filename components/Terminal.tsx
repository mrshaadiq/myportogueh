"use client";
import { useEffect, useRef, useState } from "react";
import { profile, projects, stack } from "@/lib/data";
import { files } from "./files";

const HELP = "help · ls · open <file> · about · projects · stack · contact · whoami · clear";

export default function Terminal({ open }: { open: (file: string) => void }) {
  const [log, setLog] = useState<string[]>(["visitor@muzhaffar:~$ help", HELP]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { box.current?.scrollTo(0, box.current.scrollHeight); }, [log]);

  function run(raw: string) {
    const [cmd, ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    if (cmd === "clear") return setLog([]);
    let out = "";
    const go = (f: string) => { open(f); out = `membuka ${f} ...`; };
    switch (cmd.toLowerCase()) {
      case "": break;
      case "help": out = HELP; break;
      case "ls": out = files.join("  "); break;
      case "about": go("about.ts"); break;
      case "contact": go("contact.sh"); break;
      case "stack": go("stack.json"); out = Object.values(stack).flat().join(", "); break;
      case "projects": out = projects.map((p) => `${p.slug.padEnd(15)} ${p.desc}`).join("\n"); break;
      case "whoami": out = `${profile.name} — ${profile.role}`; break;
      case "open":
      case "cat": {
        const f = files.find((x) => x.toLowerCase() === arg || x.toLowerCase().split(".")[0] === arg);
        if (f) go(f); else out = `file tidak ditemukan: ${arg || "(kosong)"}`;
        break;
      }
      case "sudo": out = "nice try 😄"; break;
      default: out = `command not found: ${cmd}. ketik "help"`;
    }
    setLog((l) => [...l, `visitor@muzhaffar:~$ ${raw}`, ...(out ? [out] : [])]);
  }

  return (
    <section className="terminal" aria-label="Terminal">
      <div className="term-title">TERMINAL</div>
      <div className="term-body" ref={box}>
        <div role="log">
          {log.map((l, i) => <pre key={i} className={l.startsWith("visitor@") ? "k" : ""}>{l}</pre>)}
        </div>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) history.current.push(value);
          cursor.current = history.current.length;
          run(value);
          setValue("");
        }}>
          <label htmlFor="cmd" className="k">$</label>
          <input id="cmd" value={value} autoComplete="off" autoCapitalize="off" spellCheck={false}
            aria-label="Perintah terminal" placeholder='ketik "help"'
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              cursor.current = Math.max(0, Math.min(history.current.length, cursor.current + (e.key === "ArrowUp" ? -1 : 1)));
              setValue(history.current[cursor.current] ?? "");
            }} />
        </form>
      </div>
    </section>
  );
}
