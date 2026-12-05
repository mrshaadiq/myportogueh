"use client";
import { useEffect, useRef } from "react";

// Huruf menebal dan memanjang mengikuti kursor atau sentuhan.
export default function Name({ full }: { full: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...el.querySelectorAll<HTMLElement>("i")];
    const paint = (x: number, y: number) => {
      const reach = el.clientWidth * 0.22;
      // baca semua posisi dulu, baru tulis, supaya layout tidak dihitung berulang
      const near = letters.map((l) => {
        const b = l.getBoundingClientRect();
        return Math.max(0, 1 - Math.hypot(x - (b.left + b.width / 2), y - (b.top + b.height / 2)) / reach);
      });
      letters.forEach((l, i) => {
        l.style.fontWeight = String(Math.round(500 + near[i] * 400));
        l.style.transform = `scaleY(${1 + near[i] * 0.28})`;
      });
    };
    const reset = () => letters.forEach((l) => { l.style.fontWeight = ""; l.style.transform = ""; });
    const move = (e: PointerEvent) => paint(e.clientX, e.clientY);

    // satu sapuan saat dibuka, supaya orang tahu namanya bisa bereaksi
    let step = 0;
    const sweep = setInterval(() => {
      const b = el.getBoundingClientRect();
      step++;
      paint(b.left + (b.width * step) / 40, b.top + b.height / 2);
      if (step >= 44) { clearInterval(sweep); reset(); }
    }, 35);
    const stop = () => clearInterval(sweep);

    window.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", stop);
    el.addEventListener("pointerdown", stop);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      clearInterval(sweep);
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("pointerdown", stop);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <h1 ref={ref} aria-label={full}>
      {full.toUpperCase().split(" ").map((word) => (
        <span key={word} aria-hidden="true">
          {[...word].map((c, i) => <i key={i}>{c}</i>)}
        </span>
      ))}
    </h1>
  );
}
