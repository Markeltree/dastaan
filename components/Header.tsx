"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { External } from "./Effects";
import { brand, nav } from "@/lib/data";

export const SocialIcons = () => (
  <div className="socials">
    <a href="#" aria-label="Instagram">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
    </a>
    <a href="#" aria-label="Facebook">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z" /></svg>
    </a>
    <a href="#" aria-label="TikTok">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.4 5 4.6" /></svg>
    </a>
  </div>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <button className="header__menu" onClick={() => setOpen(true)} aria-label="Open menu">
          <span className="burger"><i /><i /><i /></span>
          <span>MENU</span>
        </button>
        <a href="#top" className="header__logo" aria-label={brand.name}>
          <Logo size={46} />
        </a>
        <div className="header__cta">
          <a href="#reserve" className="btn btn--ghost">Order <External /></a>
          <a href="#reserve" className="btn btn--gold">Reserve <External /></a>
        </div>
      </header>

      <div className={`overlay ${open ? "open" : ""}`} aria-hidden={!open}>
        <button className="overlay__close" onClick={() => setOpen(false)}>✕ CLOSE</button>
        <nav className="overlay__nav">
          {nav.map((item, i) => (
            <a key={item} href="#top" style={{ ["--i" as string]: i }} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>
              {item}
            </a>
          ))}
          <div className="overlay__cta">
            <a href="#reserve" className="btn btn--gold" onClick={() => setOpen(false)}>Reserve <External /></a>
            <a href="#reserve" className="btn btn--ghost" onClick={() => setOpen(false)}>Order <External /></a>
          </div>
        </nav>
        <aside className="overlay__side">
          <Logo size={70} stacked />
          <div>
            <h6>Find us</h6>
            <p>{brand.address[0]}<br />{brand.address[1]}</p>
          </div>
          <div>
            <h6>Reservations</h6>
            <p>{brand.phone}<br />{brand.email}</p>
          </div>
          <div>
            <h6>Follow the tale</h6>
            <SocialIcons />
          </div>
        </aside>
      </div>
    </>
  );
}
