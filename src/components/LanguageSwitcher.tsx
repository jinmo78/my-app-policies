"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  label: string;
  names: { ko: string; en: string };
};

export default function LanguageSwitcher({ lang, label, names }: Props) {
  const pathname = usePathname() || `/${lang}`;
  const rest = pathname.replace(/^\/(ko|en)(?=\/|$)/, "");

  return (
    <div className="lang" role="group" aria-label={label}>
      {(["ko", "en"] as const).map((code) => (
        <a
          key={code}
          href={`/${code}${rest}`}
          hrefLang={code}
          lang={code}
          aria-label={names[code]}
          aria-current={lang === code ? "true" : undefined}
        >
          {code === "ko" ? "KR" : "EN"}
        </a>
      ))}
    </div>
  );
}
