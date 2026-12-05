"use client";
import { useEffect, useState } from "react";

const LINES = ["$ npm run muzhaffar", "✓ loading profile", "✓ compiling projects", "✓ starting dev server", "ready"];

/** Layar pembuka, sekali per sesi. Klik atau tombol apa saja untuk skip. */
export default function Boot() {
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("booted") === "1"; } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    let n = 0;
    const done = () => {
      clearInterval(timer);
      try { sessionStorage.setItem("booted", "1"); } catch {}
      setStep(null);
    };
    const timer = setInterval(() => (++n > LINES.length ? done() : setStep(n)), 320);
    addEventListener("keydown", done, { once: true });
    addEventListener("pointerdown", done, { once: true });
    return () => {
      clearInterval(timer);
      removeEventListener("keydown", done);
      removeEventListener("pointerdown", done);
    };
  }, []);

  if (step === null) return null;
  return (
    <div className="boot" role="status">
      <div>
        <b>&lt;M/&gt;</b>
        {LINES.slice(0, step).map((l) => <p key={l}>{l}</p>)}
        <progress value={step} max={LINES.length} />
        <small>klik atau tekan tombol apa saja untuk skip</small>
      </div>
    </div>
  );
}
