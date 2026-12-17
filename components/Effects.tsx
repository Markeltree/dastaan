"use client";

import { Fragment, useEffect, useRef } from "react";

/** Fixed twinkling starfield behind the whole page, drifting slightly with scroll. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: { x: number; y: number; r: number; p: number; s: number; gold: boolean }[] = [];
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 6500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.25,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.015 + 0.004,
        gold: Math.random() < 0.12,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const drift = window.scrollY * 0.04;
      for (const st of stars) {
        st.p += reduce ? 0 : st.s;
        const a = 0.25 + (Math.sin(st.p) + 1) * 0.35;
        const y = (((st.y - drift * st.r) % h) + h) % h;
        ctx.beginPath();
        ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = st.gold ? `rgba(239,215,154,${a})` : `rgba(246,241,231,${a * 0.8})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

/**
 * Page-wide behaviours wired by data attributes:
 *  - [data-reveal] / [data-inview]: gets `.in` when scrolled into view
 *  - [data-parallax="0.15"]: translates with scroll relative to viewport centre
 *  - [data-tilt]: 3D tilt + cursor spotlight on hover
 */
export function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-reveal],[data-inview]").forEach((el) => io.observe(el));

    const para = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        for (const el of para) {
          const r = el.parentElement!.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = parseFloat(el.dataset.parallax || "0.15");
          const offset = (r.top + r.height / 2 - vh / 2) * -speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const fine = window.matchMedia("(pointer: fine)").matches;
    const tilts = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]")) : [];
    const move = (e: MouseEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    };
    const leave = (e: MouseEvent) => ((e.currentTarget as HTMLElement).style.transform = "");
    tilts.forEach((el) => {
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      tilts.forEach((el) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return null;
}

/** Headline that rises in word by word; wrap the gold phrase in `gold`. */
export function SplitHeading({
  text,
  gold,
  as: Tag = "h2",
  className = "h2",
}: {
  text: string;
  gold?: string;
  as?: "h2" | "h1" | "h3";
  className?: string;
}) {
  let i = 0;
  const words = (s: string, isGold = false) =>
    s
      .split(" ")
      .filter(Boolean)
      .map((w) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ ["--i" as string]: i++ }} className={isGold ? "gold-text" : undefined}>
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ));
  return (
    <Tag className={`${className} split`} data-inview>
      {words(text)}
      {gold && words(gold, true)}
    </Tag>
  );
}

export const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M1 6h10M7 2l4 4-4 4" />
  </svg>
);

export const External = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    <path d="M5 2H2v8h8V7M7 1h4v4M11 1 5.5 6.5" />
  </svg>
);
