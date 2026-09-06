"use client";

import { useState } from "react";
import { BrandLockup } from "./brand-lockup";

type Locale = "en" | "fr";
type NavItem = { href: string; label: string };

export function SecondaryHeader({
  locale,
  homeUrl,
  languageUrl,
  navItems,
}: {
  locale: Locale;
  homeUrl: string;
  languageUrl: string;
  navItems: NavItem[];
}) {
  const [open, setOpen] = useState(false);
  const isFr = locale === "fr";

  return (
    <header className="team-header content-header">
      <a className="brand" href={homeUrl} onClick={() => setOpen(false)}>
        <BrandLockup locale={locale} compact />
      </a>
      <nav className="secondary-desktop-nav" aria-label={isFr ? "Navigation principale" : "Primary navigation"}>
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <div className="secondary-header-actions">
        <a className="language-link" href={languageUrl} hrefLang={isFr ? "en-CA" : "fr-CA"} lang={isFr ? "en" : "fr"}>{isFr ? "EN" : "FR"}</a>
        <button className={`menu-toggle${open ? " is-open" : ""}`} type="button" aria-label={open ? (isFr ? "Fermer le menu" : "Close navigation") : (isFr ? "Ouvrir le menu" : "Open navigation")} aria-expanded={open} aria-controls="secondary-mobile-navigation" onClick={() => setOpen((value) => !value)}><span /><span /></button>
      </div>
      <nav className={`mobile-nav secondary-mobile-nav${open ? " is-open" : ""}`} id="secondary-mobile-navigation" aria-label={isFr ? "Navigation mobile" : "Mobile navigation"}>
        {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
      </nav>
    </header>
  );
}
