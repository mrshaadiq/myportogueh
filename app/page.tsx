import type { CSSProperties } from "react";
import Menu from "@/components/Menu";
import Name from "@/components/Name";
import Shell from "@/components/Shell";
import Visual from "@/components/Visual";
import { education, experience, profile, projects, stack } from "@/lib/data";
import { getContributions } from "@/lib/github";
import { icons } from "@/lib/icons";

const name = profile.short.toUpperCase();
const mono: Record<string, string> = { "C#": "C#", Photoshop: "Ps", Canva: "Cv" };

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

export default async function Page() {
  const days = await getContributions(profile.github);
  const skills = stack.flatMap((g) => g.items.map(([name]) => name));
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

      <div className="progress" aria-hidden="true" />

      <main id="top">
        <div className="wrap hero">
          <p className="meta">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
          </p>
          <Name full={profile.name} />
          <div className="intro">
            <div>
              <p className="lead">
                Fullstack developer, sekarang pegang front-end di Dignition sambil kuliah Sistem Informasi di {education.school}. <em>{profile.tagline}</em>
              </p>
              <div className="actions">
                <a className="btn solid" href="#work">Lihat karya</a>
                <a className="btn" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
            <Shell />
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].map((copy) => (
              <p key={copy}>{skills.map((s) => <span key={s}>{s}</span>)}</p>
            ))}
          </div>
        </div>

        <Section id="work" title="selected work" count={String(projects.length).padStart(2, "0")}>
          <ol className="cards">
            {projects.map((p, i) => (
              <li key={p.slug} className="card" style={{ "--a": p.color[0], "--ink": p.color[1], "--sub": p.color[2], "--n": i } as CSSProperties}>
                <article>
                  <b className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
                  <h3>
                    <a href={p.demo ?? `https://github.com/${profile.github}/${p.repo}`} target="_blank" rel="noreferrer">
                      {p.slug} <span aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  <p className="desc">{p.short}</p>
                  <p className="tech">{p.tech}</p>
                  <Visual p={p} />
                </article>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="about" title="about">
          <div className="bento">
            <figure className="tile portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.avatar} alt={`${profile.name} dari belakang, memakai jaket Veterantech`} width={460} height={460} loading="lazy" />
            </figure>
            {days && (
              <a className="tile graph" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">
                <small>kontribusi github · {profile.github} ↗</small>
                <div role="img" aria-label={`Grafik kontribusi GitHub ${profile.github} setahun terakhir`}>
                  {Array.from({ length: new Date(days[0].date).getUTCDay() }, (_, i) => <i key={`pad${i}`} className="pad" />)}
                  {days.map((d) => <i key={d.date} data-level={d.level} />)}
                </div>
              </a>
            )}
            <div className="tile gpa">
              <small>ipk</small>
              <b>{education.gpa.split("/")[0]}</b>
              <span>dari {education.gpa.split("/")[1]}</span>
            </div>
            <div className="tile">
              <small>kuliah</small>
              <strong>{education.school}</strong>
              <span>{education.major}</span>
            </div>
            <div className="tile">
              <small>lokasi</small>
              <strong>{profile.location}</strong>
              <span>{profile.role}</span>
            </div>
          </div>
        </Section>

        <Section id="experience" title="experience">
          <ul className="timeline">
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
          <div className="stack">
            {stack.map((g, i) => (
              <div key={g.title} className="panel">
                <header>
                  <h3><span>{String(i + 1).padStart(2, "0")} /</span> {g.title}</h3>
                  <small>{g.items.length} tech</small>
                </header>
                <p>{g.desc}</p>
                <ul>
                  {g.items.map(([t, role]) => (
                    <li key={t}>
                      {icons[t]
                        ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[t].path} /></svg>
                        : <b aria-hidden="true">{mono[t] ?? t.slice(0, 2)}</b>}
                      {t}
                      <em>{role}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
