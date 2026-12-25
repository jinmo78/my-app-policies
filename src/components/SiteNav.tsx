"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

type Props = { lang: Locale; site: Dictionary["site"]; labels: Dictionary["lang"] };

export default function SiteNav({lang, site, labels}: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const base = "/" + lang;
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    function update() {
      setScrolled(window.scrollY > 8);
      const current = sections.filter(el => el.getBoundingClientRect().top <= 140).at(-1);
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(path !== base ? "projects" : end ? "about" : current?.dataset.nav ?? current?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path, base]);
  return (
    <header className={scrolled ? "scrolled" : ""}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <div className="container bar">
        <a className="logo" href={base + "#home"} onClick={() => setOpen(false)}>
          <svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true">
            {[0,36,72,108,144].map(angle => <path key={angle} transform={`rotate(${angle} 16 16)`} d="M16 0V32" stroke="currentColor" strokeWidth="4.4"/>)}
          </svg>John.k
        </a>
        <button className="menu" ref={toggle} aria-label={site.menu} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span/><span/>
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {Object.entries(site.nav).map(([id,label]) =>
            <a key={id} href={base + "#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
          )}
        </nav>
        <LanguageSwitcher lang={lang} labels={labels}/>
      </div>
    </header>
  );
}
