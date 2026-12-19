"use client";

import { useEffect, useState } from "react";
import { ReflexLogo } from "./ReflexLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`} id="nav">
      <div className="nav-in">
        <a href="#top" className="logo">
          <ReflexLogo size={26} />
          <span>Reflex</span>
        </a>

        <nav className="nav-links" aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#use-cases">Use cases</a>
          <a href="#accessibility">Who it’s for</a>
          <a href="#compare">Compare</a>
          <a href="#faq">FAQ</a>
          <a href="#install">Install</a>
        </nav>

        <div className="nav-actions">
          <a
            href="https://github.com/Rafiul0008/muse-reflex"
            target="_blank"
            rel="noopener noreferrer"
            className="star-pill"
            aria-label="Star Muse Reflex on GitHub"
          >
            <span>★ Star</span>
            <span className="star-count">MIT</span>
          </a>
          <a
            href="https://github.com/Rafiul0008/muse-reflex/releases/latest/download/Muse-Reflex.apk"
            className="btn btn-primary btn-sm"
          >
            Download APK
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}>
        <a href="#how" onClick={() => setMenuOpen(false)}>
          How it works
        </a>
        <a href="#use-cases" onClick={() => setMenuOpen(false)}>
          Use cases
        </a>
        <a href="#accessibility" onClick={() => setMenuOpen(false)}>
          Who it’s for
        </a>
        <a href="#compare" onClick={() => setMenuOpen(false)}>
          Compare
        </a>
        <a href="#faq" onClick={() => setMenuOpen(false)}>
          FAQ
        </a>
        <a href="#install" onClick={() => setMenuOpen(false)}>
          Install
        </a>
      </div>
    </header>
  );
}
