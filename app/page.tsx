import type { CSSProperties } from "react";
import Menu from "@/components/Menu";
import { experience, profile, projects, stack } from "@/lib/data";

const name = profile.short.toUpperCase();

function Section({ id, title, count, children }: { id: string; title: string; count?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap section">
      <div className="heading">
        <h2>{`// ${title}`}</h2>
        {count && <span>{count}</span>}
      </div>
      {children}
    </section>
  );
}

export default function Page() {
  const contacts = [
    ["email", `mailto:${profile.email}`],
    ["github", `https://github.com/${profile.github}`],
    ["linkedin", `https://www.linkedin.com/in/${profile.linkedin}`],
    ["instagram", `https://www.instagram.com/${profile.instagram}`],
  ];
  return (
    <>
      <header>
        <nav className="wrap nav">
          <a href="#top">~/{profile.short.toLowerCase()}</a>
          <Menu />
        </nav>
      </header>

      <main id="top">
        <div className="hero">
          <div className="aurora" aria-hidden="true">
            {["lime", "orange", "amber"].map((c) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={c} className={`orb ${c}`} src={`/orb-${c}.svg`} alt="" />
            ))}
          </div>
          <div className="wrap hero-grid">
            <p className="status">● open to work · {profile.location.split(",")[0]}</p>
            <h1 aria-label={profile.name}>
              {[...name].map((ch, i) => (
                <span key={i} aria-hidden="true" style={{ "--i": i, "--x": `${(i / (name.length - 1)) * 100}%` } as CSSProperties}>{ch}</span>
              ))}
            </h1>
            <p className="tagline">{profile.role.charAt(0) + profile.role.slice(1).toLowerCase()}. <span>{profile.tagline}</span></p>
            <div className="code">
              <div className="dots" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={n} src={`/dot-${n}.svg`} width={10} height={10} alt="" />
                ))}
              </div>
              <pre>{`const me = {\n  name: "${profile.short}",\n  role: "developer",\n  ships: true,\n};`}</pre>
            </div>
            <a className="cta" href="#work">lihat karya ↓</a>
          </div>
        </div>

        <Section id="work" title="selected work" count={String(projects.length).padStart(2, "0")}>
          <ol className="cards">
            {projects.map((p, i) => (
              <li key={p.slug} className="card" style={{ "--a": p.color[0], "--ink": p.color[1], "--sub": p.color[2], "--n": i } as CSSProperties}>
                <a href={p.demo ?? `https://github.com/${profile.github}/${p.repo}`} target="_blank" rel="noreferrer">
                  <b className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
                  <h3>{p.slug} <span aria-hidden="true">↗</span></h3>
                  <p className="desc">{p.short}</p>
                  <p className="tech">{p.tech}</p>
                  <div className="shot">
                    {p.image
                      ? // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image} alt={`Screenshot ${p.slug}`} loading="lazy" />
                      : <span>screenshot project</span>}
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" title="experience">
          <ul>
            {experience.map((e) => (
              <li key={e.role} className="job">
                <div>
                  <h3>{e.role}</h3>
                  <p>{e.org}</p>
                </div>
                <span>{e.date}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="stack">
          <dl>
            {Object.entries(stack).map(([k, v]) => (
              <div key={k} className="row">
                <dt>{k}</dt>
                <dd>{v.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="contact">
          <p className="big">Mari ngobrol.</p>
          <ul className="contacts">
            {contacts.map(([label, href]) => (
              <li key={label}>
                <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{label} ↗</a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer>
        <div className="wrap">
          <span>git: main</span>
          <span>© 2026 {profile.name}</span>
        </div>
      </footer>
    </>
  );
}
