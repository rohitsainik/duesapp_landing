"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { href: "features",      label: "Features" },
  { href: "how-it-works",  label: "how-it-works" },
  { href: "testimonials",  label: "Reviews" },
  { href: "contact",       label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen]       = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Noto+Sans:wght@400;500;600&display=swap');

.navbar-root {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 50;
  font-family: 'Noto Sans', sans-serif;
  transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
}

.navbar-root.scrolled {
  background: rgba(245,249,255,0.92);
  border-bottom: 0.5px solid rgba(24,95,165,0.15);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 1px 24px rgba(24,95,165,0.06);
}

.navbar-root.top {
  background: transparent;
  border-bottom: 0.5px solid transparent;
}

.navbar-inner {
  max-width: 1200px; margin: 0 auto;
  padding: 0 56px;
  height: 64px;
  display: flex; align-items: center;
  justify-content: space-between;
}

/* ── Logo ── */
.nav-logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; flex-shrink: 0;
}
.nav-logo-icon {
  width: 34px; height: 34px; border-radius: 9px;
  background: linear-gradient(135deg, #185FA5 0%, #378ADD 100%);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 14px; color: #fff;
}
.nav-logo-text {
  font-family: 'Syne', sans-serif;
  font-weight: 700; font-size: 17px; color: #0C1A2E;
  letter-spacing: -0.3px;
}
.nav-logo-text span { color: #185FA5; }

/* ── Desktop links ── */
.nav-links {
  display: flex; align-items: center; gap: 36px;
  list-style: none;
}
.nav-link {
  position: relative;
  font-size: 13.5px; font-weight: 500;
  color: #5A7290;
  text-decoration: none;
  transition: color 0.2s;
  white-space: nowrap;
}
.nav-link::after {
  content: '';
  position: absolute; left: 0; bottom: -3px;
  width: 0; height: 1.5px;
  background: #185FA5;
  transition: width 0.25s ease;
}
.nav-link:hover { color: #0C1A2E; }
.nav-link:hover::after { width: 100%; }

/* ── CTA buttons ── */
.nav-actions { display: flex; gap: 10px; align-items: center; }

.btn-login {
  padding: 8px 18px;
  border: 0.5px solid rgba(24,95,165,0.25);
  border-radius: 8px; background: transparent;
  color: #185FA5;
  font-size: 13.5px; font-weight: 500;
  cursor: pointer; font-family: 'Noto Sans', sans-serif;
  transition: all 0.2s; text-decoration: none;
  display: inline-flex; align-items: center;
}
.btn-login:hover {
  background: rgba(24,95,165,0.07);
  color: #0C447C;
  border-color: rgba(24,95,165,0.4);
}

.btn-register {
  padding: 8px 20px;
  border: none; border-radius: 8px;
  background: #185FA5; color: #fff;
  font-size: 13.5px; font-weight: 600;
  cursor: pointer; font-family: 'Noto Sans', sans-serif;
  transition: background 0.2s, transform 0.15s;
  text-decoration: none;
  display: inline-flex; align-items: center; gap: 6px;
}
.btn-register:hover { background: #1266B3; transform: translateY(-1px); }

/* ── Hamburger ── */
.hamburger {
  display: none;
  flex-direction: column; justify-content: center;
  gap: 5px; background: none; border: none;
  cursor: pointer; padding: 4px; width: 36px; height: 36px;
}
.ham-line {
  display: block; height: 1.5px; width: 22px;
  background: #185FA5;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform-origin: center;
}
.ham-open .ham-line:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.ham-open .ham-line:nth-child(2) { opacity: 0; }
.ham-open .ham-line:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* ── Mobile menu ── */
.mobile-menu {
  display: none;
  background: rgba(245,249,255,0.98);
  border-top: 0.5px solid rgba(24,95,165,0.12);
  backdrop-filter: blur(20px);
  padding: 20px 28px 28px;
}
.mobile-menu.open { display: block; }

.mobile-link {
  display: block;
  padding: 12px 0;
  border-bottom: 0.5px solid rgba(24,95,165,0.08);
  font-size: 14px; font-weight: 500;
  color: #5A7290;
  text-decoration: none;
  transition: color 0.2s;
}
.mobile-link:last-of-type { border-bottom: none; }
.mobile-link:hover { color: #185FA5; }

.mobile-actions {
  display: flex; gap: 10px; margin-top: 20px;
}
.mobile-actions .btn-login,
.mobile-actions .btn-register { flex: 1; justify-content: center; }

@media (max-width: 820px) {
  .navbar-inner { padding: 0 24px; }
  .nav-links { display: none; }
  .nav-actions { display: none; }
  .hamburger { display: flex; }
}
      `}</style>

      <header className={`navbar-root ${isScrolled ? "scrolled" : "top"}`}>
        <div className="navbar-inner">

          {/* Logo */}
          <Link href="/" className="nav-logo">
            <div className="nav-logo-icon">LM</div>
            <span className="nav-logo-text">
              Loan<span>Sathi</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={`#${item.href}`} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="nav-actions">
            <Link href="/login" className="btn-login">
              Login karein
            </Link>
            <Link href="/register" className="btn-register">
              Shuru karein →
            </Link>
          </div>

          {/* Hamburger */}
          <button
            aria-label="Menu toggle"
            className={`hamburger ${isOpen ? "ham-open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="ham-line" />
            <span className="ham-line" />
            <span className="ham-line" />
          </button>
        </div>

        {/* Mobile menu */}
        <nav className={`mobile-menu ${isOpen ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={`#${item.href}`}
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mobile-actions">
            <Link href="/login" className="btn-login" onClick={() => setIsOpen(false)}>
              Login karein
            </Link>
            <Link href="/register" className="btn-register" onClick={() => setIsOpen(false)}>
              Shuru karein →
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}