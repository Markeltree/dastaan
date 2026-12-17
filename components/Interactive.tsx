"use client";

import { useEffect, useRef, useState } from "react";
import { plates, reviews, stats } from "@/lib/data";

/** Plates glide sideways and spin as the section scrolls through the viewport. */
export function Plates() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const w = wrap.current, t = track.current;
      if (!w || !t) return;
      const r = w.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const max = t.scrollWidth - window.innerWidth;
      t.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`;
      Array.from(t.children).forEach((el, i) => {
        const dir = i % 2 ? -1 : 1;
        (el as HTMLElement).style.transform = `rotate(${(p * 140 * dir).toFixed(2)}deg) translateY(${(Math.sin(p * Math.PI * 2 + i) * 18).toFixed(1)}px)`;
      });
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <div className="plates" ref={wrap}>
      <div className="plates__track" ref={track}>
        {plates.map((src, i) => (
          <div className="plate" key={i}>
            <img src={src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Counter({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 2200;
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / dur);
        setVal(to * (1 - Math.pow(1 - k, 4)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}

export function Stats() {
  return (
    <div className="stats" data-reveal>
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <div className="stat__num">
            {s.value === null ? "∞" : <Counter to={s.value} decimals={s.decimals} />}
            {s.suffix && <small>{s.suffix}</small>}
          </div>
          <div className="stat__label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export function ReviewSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % reviews.length), 6500);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="slides">
        {reviews.map((r, n) => (
          <blockquote key={n} className={`slide ${n === i ? "active" : ""}`} aria-hidden={n !== i}>
            <p>{r.text}</p>
            <cite>{r.name} · Guest review</cite>
          </blockquote>
        ))}
      </div>
      <div className="dots">
        {reviews.map((_, n) => (
          <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Review ${n + 1}`} />
        ))}
      </div>
    </div>
  );
}
