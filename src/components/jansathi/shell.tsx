import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AudioLines, ShieldCheck, Languages, Type, Contrast, Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { languages, type Language } from "@/lib/jansathi";
import { usePreferences } from "./preferences";
export function BrandMark() {
  return (
    <span className="brand-mark">
      <AudioLines aria-hidden="true" />
    </span>
  );
}
export function Header() {
  const { t, language, setLanguage, large, setLarge, contrast, setContrast } = usePreferences();
  const [open, setOpen] = useState(false);
  const nav = [
    { to: "/", label: t.home },
    { to: "/services", label: t.services },
    { to: "/chat", label: t.chat },
    { to: "/how-it-works", label: t.how },
    { to: "/about", label: t.about },
  ] as const;
  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-message">
            <ShieldCheck />
            <span>{t.tagline}</span>
          </span>
          <div className="utility-controls">
            <Button variant="ghost" aria-pressed={large} onClick={() => setLarge(!large)}>
              <Type />
              {t.large}
            </Button>
            <Button variant="ghost" aria-pressed={contrast} onClick={() => setContrast(!contrast)}>
              <Contrast />
              {t.contrast}
            </Button>
          </div>
        </div>
      </div>
      <header className="main-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="JanSathi home">
            <BrandMark />
            <div>
              <div className="brand-name">
                Jan<span>Sathi</span>
              </div>
              <span className="brand-tagline">{t.tagline}</span>
            </div>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-language">
            <Languages aria-hidden="true" />
            <select
              aria-label="Language"
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
            >
              {languages.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link" onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer() {
  const { t } = usePreferences();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 JanSathi</span>
        <span className="footer-note">
          {t.footer}
          <Heart aria-hidden="true" />
        </span>
        <div className="footer-links">
          <Link to="/about">{t.about}</Link>
          <Link to="/how-it-works">{t.how}</Link>
        </div>
      </div>
    </footer>
  );
}
