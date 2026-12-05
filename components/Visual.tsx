import type { Project } from "@/lib/data";

// Tiap project punya visual sendiri. Selain Dignition, ini ilustrasi, bukan screenshot.
export default function Visual({ p }: { p: Project }) {
  if (p.visual === "browser")
    return (
      <div className="shot browser">
        <div className="bar">{p.demo?.replace("https://", "")}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image && <img src={p.image} alt={`Tampilan ${p.slug}`} loading="lazy" />}
      </div>
    );
  if (p.visual === "terminal")
    return (
      <div className="shot term">
        <small>ilustrasi alur · {p.slug}</small>
        <ol>
          {p.flow?.map((f, i) => (
            <li key={f} style={{ animationDelay: `${i * 0.8}s` }}><b>{i ? "→" : "$"}</b> {f}</li>
          ))}
        </ol>
      </div>
    );
  if (p.visual === "phone")
    return (
      <div className="shot phone">
        <i className="notch" />
        <small>ilustrasi</small>
        <ul>{p.flow?.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    );
  return (
    <fieldset className="shot checklist">
      <legend className="sr">Demo alur {p.slug}</legend>
      <small>coba centang · demo, bukan alat diagnosis</small>
      {p.flow?.map((f) => (
        <label key={f}><input type="checkbox" /> {f}</label>
      ))}
    </fieldset>
  );
}
