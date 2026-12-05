import type { CSSProperties, ReactNode } from "react";
import { education, experience, profile, projects, stack, type Project } from "@/lib/data";
import type { Day } from "@/lib/github";

type Open = (file: string) => void;

// Urutan grup = urutan CLASSES di bawah.
const TOKEN = /(\/\/.*$|^#.*$|^Date:.*$)|("[^"]*")|\b(export|default|function|return|const|commit)\b|\b(true|false|\d+(?:\.\d+)?)\b|(<\/?[A-Za-z]*|\/?>)|(\b[A-Za-z]+(?=[:=]))|\b([A-Z][A-Za-z]*(?=\()|developer\b)|([{}()\[\]])/g;
const CLASSES = ["c", "s", "k", "n", "tag", "p", "fn", "br"];

function highlight(line: string): ReactNode[] {
  if (/^\s+\+ /.test(line)) return [<span key="add" className="add">{line}</span>];
  if (/^commit /.test(line)) return [<span key="c" className="n">{line}</span>];
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    out.push(line.slice(last, m.index));
    const cls = CLASSES[m.slice(1).findIndex(Boolean)];
    out.push(<span key={m.index} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

function Code({ lines }: { lines: string[] }) {
  return (
    <ol className="code">
      {lines.map((l, i) => <li key={i} style={delay(i)}><code>{highlight(l)}</code></li>)}
    </ol>
  );
}

export function Heatmap({ days }: { days: Day[] | null }) {
  if (!days) return null;
  const active = days.filter((d) => d.level > 0).length;
  return (
    <figure className="heat">
      <figcaption className="c">// github activity: {active} hari aktif setahun terakhir</figcaption>
      <div className="cells" role="img" aria-label={`Kalender kontribusi GitHub, ${active} hari aktif`}>
        {days.map((d, i) => <i key={d.date} data-l={d.level} title={d.date} style={delay(Math.floor(i / 7))} />)}
      </div>
    </figure>
  );
}

function Shot({ p }: { p: Project }) {
  if (p.image) return <img className="shot" src={p.image} alt={`Screenshot ${p.slug}`} />;
  return (
    <div className="shot fake" aria-hidden="true">
      <b>{p.slug}</b>
      <span>{p.stack.slice(0, 3).join(" · ")}</span>
    </div>
  );
}

function Readme({ days, open }: { days: Day[] | null; open: Open }) {
  const source = [
    "export default function Me() {",
    "  return (",
    "    <Developer",
    `      name="${profile.short}"`,
    `      role="${profile.role}"`,
    `      status="${profile.openToWork ? "open_to_work" : "busy"}"`,
    "    >",
    "      <Builds>web apps</Builds>",
    "      <Builds>APIs</Builds>",
    "      <Ships>to production</Ships>",
    "    </Developer>",
    "  );",
    "}",
  ];
  return (
    <div className="split">
      <div className="source" aria-hidden="true"><Code lines={source} /></div>
      <div className="preview">
        <p className="live">● LIVE PREVIEW</p>
        <div className="hero">
          <img className="avatar" src={profile.avatar} alt={`Foto profil ${profile.name}`} width={112} height={112} />
          <div>
            <h1>{profile.short.toUpperCase()}</h1>
            <p className="p typed">{profile.role}.</p>
            <p className="mu">{profile.tagline}</p>
          </div>
        </div>
        <div className="actions">
          <button className="btn solid" onClick={() => open(`${projects[0].slug}.tsx`)}>▶ run projects</button>
          {profile.resumeUrl
            ? <a className="btn" href={profile.resumeUrl}>open resume.pdf</a>
            : <button className="btn" onClick={() => open("contact.sh")}>./contact.sh</button>}
        </div>
        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].flatMap((n) => Object.values(stack).flat().map((t) => <span key={n + t}>{t}</span>))}
          </div>
        </div>
        <Heatmap days={days} />
        <h2>## pinned</h2>
        <div className="pins">
          {projects.map((p, i) => (
            <button key={p.slug} style={delay(i)} className="pin" onClick={() => open(`${p.slug}.tsx`)}>
              <Shot p={p} />
              <b>▸ {p.slug}</b>
              <span>{p.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectView({ p }: { p: Project }) {
  const rows = [["problem", p.problem], ["feature", p.feature], ["result", p.result], ["stack", p.stack.join(", ")]];
  return (
    <article className="doc">
      <h1 className="path">~/projects/{p.slug}</h1>
      <p className="c">// {p.desc}</p>
      <Shot p={p} />
      <dl>{rows.map(([k, v], i) => <div key={k} style={delay(i)}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="actions">
        {p.demo && <a className="btn solid" href={p.demo} target="_blank" rel="noreferrer">▶ live demo</a>}
        {p.repo && <a className="btn solid" href={`https://github.com/${profile.github}/${p.repo}`} target="_blank" rel="noreferrer">view source ↗</a>}
      </div>
    </article>
  );
}

export default function View({ file, days, open }: { file: string; days: Day[] | null; open: Open }) {
  if (file === "README.md") return <Readme days={days} open={open} />;

  const project = projects.find((p) => `${p.slug}.tsx` === file);
  if (project) return <ProjectView p={project} />;

  const list = (v: string[]) => `[${v.map((s) => `"${s}"`).join(", ")}]`;

  if (file === "about.ts")
    return (
      <div className="doc">
        <h1 className="sr">Tentang {profile.name}</h1>
        <Code lines={[
          "// siapa gw",
          "export const developer = {",
          `  name: "${profile.name}",`,
          `  role: "${profile.role}",`,
          `  location: "${profile.location}",`,
          `  loves: ["front-end", "web apps", "design"],`,
          "  education: {",
          `    school: "${education.school}",`,
          `    major: "${education.major}",`,
          `    period: "${education.period}",`,
          `    gpa: "${education.gpa}",`,
          "  },",
          `  workflow: "idea → code → deploy",`,
          `  openToWork: ${profile.openToWork},`,
          "};",
        ]} />
      </div>
    );

  if (file === "stack.json")
    return (
      <div className="doc">
        <h1 className="sr">Tech stack</h1>
        <Code lines={["{", ...Object.entries(stack).map(([k, v], i, a) => `  "${k}": ${list(v)}${i < a.length - 1 ? "," : ""}`), "}"]} />
        <Heatmap days={days} />
      </div>
    );

  if (file === "experience.log")
    return (
      <div className="doc">
        <h1 className="sr">Pengalaman</h1>
        <Code lines={experience.flatMap((e) => [`commit ${e.hash}`, `Date:   ${e.date}`, `    ${e.role} @ ${e.org}`, ...e.notes.map((n) => `    + ${n}`), ""])} />
      </div>
    );

  const links = [
    ["github", `https://github.com/${profile.github}`, profile.github],
    ["linkedin", `https://www.linkedin.com/in/${profile.linkedin}/`, profile.linkedin],
    ["instagram", `https://www.instagram.com/${profile.instagram}/`, profile.instagram],
    ...(profile.email ? [["email", `mailto:${profile.email}`, profile.email]] : []),
  ];
  return (
    <div className="doc">
      <h1 className="sr">Kontak</h1>
      <Code lines={["#!/bin/bash", "# punya project atau lowongan? kabarin gw"]} />
      <ul className="links">
        {links.map(([k, href, label]) => (
          <li key={k}><a className="btn" href={href} target="_blank" rel="noreferrer">$ open {k} <span className="mu">{label}</span> ↗</a></li>
        ))}
      </ul>
    </div>
  );
}
