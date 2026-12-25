import type { Metadata } from "next";
import { Archivo, Noto_Sans_KR } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getAllApps } from "@/lib/apps";
import { getNavKey } from "@/lib/catalog";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const body = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-body", preload: false });

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: langParam } = await params;
  if (!isLocale(langParam)) return {};
  const dict = getDictionary(langParam);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const navByApp = Object.fromEntries(getAllApps(lang).map((app) => [app.id, getNavKey(app)]));

  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          {dict.site.skip}
        </a>
        <SiteHeader
          lang={lang}
          nav={dict.site.nav}
          navByApp={navByApp}
          langNames={dict.lang}
          labels={{
            open: dict.site.menuOpen,
            close: dict.site.menuClose,
            nav: dict.site.navLabel,
            lang: dict.site.langLabel,
          }}
        />
        {children}
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
