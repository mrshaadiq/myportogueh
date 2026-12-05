"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import type { Day } from "@/lib/github";
import Boot from "./Boot";
import Terminal from "./Terminal";
import View from "./Views";
import { files } from "./files";

const isProject = (f: string) => f.endsWith(".tsx");

export default function IDE({ days }: { days: Day[] | null }) {
  const [active, setActive] = useState("README.md");
  const [tabs, setTabs] = useState(["README.md"]);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const palette = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);

  const show = useCallback((f: string) => {
    setActive(f);
    setTabs((t) => (t.includes(f) ? t : [...t, f]));
    setDrawer(false);
    main.current?.scrollTo(0, 0);
  }, []);
  // URL hash jadi sumber navigasi: bisa di-share dan tombol back jalan.
  const open = useCallback((f: string) => { location.hash = f; show(f); }, [show]);

  useEffect(() => {
    const sync = () => {
      const f = decodeURIComponent(location.hash.slice(1)) || "README.md";
      if (files.includes(f)) show(f);
    };
    const keys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["p", "k"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        setQuery("");
        if (!palette.current?.open) palette.current?.showModal();
      }
      if (e.key === "Escape") setDrawer(false);
    };
    sync();
    addEventListener("hashchange", sync);
    addEventListener("keydown", keys);
    return () => { removeEventListener("hashchange", sync); removeEventListener("keydown", keys); };
  }, [show]);

  function close(f: string) {
    const rest = tabs.filter((t) => t !== f);
    const next = rest.length ? rest : ["README.md"];
    setTabs(next);
    if (f === active) open(next[next.length - 1]);
  }

  const found = files.filter((f) => f.toLowerCase().includes(query.toLowerCase()));
  const pick = (f: string) => { palette.current?.close(); open(f); };

  const row = (f: string) => (
    <li key={f}>
      <button className={`${f === active ? "on" : ""} ${isProject(f) ? "nested" : ""}`}
        aria-current={f === active ? "page" : undefined} onClick={() => open(f)}>{f}</button>
    </li>
  );
  const firstProject = files.findIndex(isProject);

  return (
    <div className="ide">
      <Boot />
      <header className="titlebar">
        <button className="menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)}>☰ explorer</button>
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="title">muzhaffar — portfolio</span>
        <button className="search" onClick={() => { setQuery(""); palette.current?.showModal(); }}>
          ⌕ <span>cari file (Ctrl+P)</span><span className="sr">Cari file</span>
        </button>
      </header>

      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <nav className={`explorer ${drawer ? "open" : ""}`} aria-label="Explorer">
        <p>EXPLORER</p>
        <ul>
          {files.slice(0, firstProject).map(row)}
          <li className="folder">▾ projects/</li>
          {files.slice(firstProject).map(row)}
        </ul>
      </nav>

      <div className="editor">
        <div className="tabs">
          {tabs.map((f) => (
            <span key={f} className={f === active ? "tab on" : "tab"}>
              <button onClick={() => open(f)}>{f}</button>
              {tabs.length > 1 && <button aria-label={`Tutup ${f}`} onClick={() => close(f)}>×</button>}
            </span>
          ))}
        </div>
        <div className="crumbs">muzhaffar-portfolio › {isProject(active) ? "projects › " : ""}{active}</div>
        <main ref={main} key={active}>
          <View file={active} days={days} open={open} />
        </main>
        <Terminal open={open} />
      </div>

      <footer className="status">
        <span>git: main</span>
        {profile.openToWork && <span>● open to work</span>}
        <span>{profile.location}</span>
      </footer>

      <dialog ref={palette} className="palette" aria-label="Cari file"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <form onSubmit={(e) => { e.preventDefault(); if (found[0]) pick(found[0]); }}>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ketik nama file..." aria-label="Nama file" />
          <ul>
            {found.map((f) => <li key={f}><button type="button" onClick={() => pick(f)}>{f}</button></li>)}
            {!found.length && <li className="mu">tidak ada file</li>}
          </ul>
        </form>
      </dialog>
    </div>
  );
}
