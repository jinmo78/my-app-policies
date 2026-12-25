"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ lang, labels }: {lang: Locale; labels: Record<Locale,string>}) {
  const path = usePathname();
  return (
    <div className="languages">
      <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="1.4" aria-hidden="true">
        <circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="3.6" ry="8.5"/><path d="M2 10H18"/>
      </svg>
      {locales.map(code => <a key={code} hrefLang={code} aria-label={labels[code]}
        href={path.replace(/^\/(ko|en)/, "/" + code)}
        onClick={event => {event.currentTarget.hash = window.location.hash;}}
        aria-current={lang === code ? "page" : undefined}>{code === "ko" ? "KR" : "EN"}</a>)}
    </div>
  );
}
