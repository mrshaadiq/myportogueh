"use client";
import { useState } from "react";

const links = ["work", "about", "experience", "stack", "contact"];

export default function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? "tutup" : "menu"}
      </button>
      <ul id="nav-links" className={open ? "links open" : "links"}>
        {links.map((l) => (
          <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)}>{l}</a></li>
        ))}
      </ul>
    </>
  );
}
