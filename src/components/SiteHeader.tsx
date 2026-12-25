"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import type { NavKey } from "@/lib/catalog";
import type { Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  nav: Record<NavKey, string>;
  /** 상세 페이지에서 활성으로 표시할 메뉴 */
  navByApp: Record<string, NavKey>;
  langNames: { ko: string; en: string };
  labels: { open: string; close: string; nav: string; lang: string };
};

const keys: NavKey[] = ["home", "apps", "games", "content", "about"];

export default function SiteHeader({ lang, nav, navByApp, langNames, labels }: Props) {
  const base = `/${lang}`;
  const pathname = usePathname() || base;
  const isHome = pathname === base || pathname === `${base}/`;
  const [section, setSection] = useState<NavKey>("home");
  // 메뉴를 연 주소를 기억해 두면 페이지를 옮길 때 저절로 닫힌다.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  const appId = pathname.split("/")[3];
  const current = isHome ? section : navByApp[appId];

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSection((entry.target as HTMLElement).dataset.nav as NavKey);
          }
        }
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );
    document.querySelectorAll("[data-nav]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      toggleRef.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const onWide = () => wide.matches && setOpenedAt(null);
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = keys.map((key) => (
    <a
      key={key}
      href={key === "home" ? `${base}#top` : `${base}#${key}`}
      aria-current={current === key ? "true" : undefined}
      onClick={() => setOpenedAt(null)}
    >
      {nav[key]}
    </a>
  ));

  return (
    <>
      <header className="header">
        <div className="container header-row">
          <a href={base} className="wordmark">
            John<span>.</span>k
          </a>
          <nav className="nav" aria-label={labels.nav}>
            {links}
          </nav>
          <LanguageSwitcher lang={lang} label={labels.lang} names={langNames} />
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.close : labels.open}
            onClick={() => setOpenedAt(open ? null : pathname)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} inert={!open}>
        <nav aria-label={labels.nav}>{links}</nav>
      </div>
    </>
  );
}
