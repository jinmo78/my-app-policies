import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import localFont from "next/font/local";
import SiteNav from "@/components/SiteNav";

const geist = localFont({
  src: "../../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
  variable: "--geist",
});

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
    openGraph: { ...dict.meta, siteName: "John.k", locale: langParam === "ko" ? "ko_KR" : "en_US" },
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang: langParam } = await params;
  if (!isLocale(langParam)) notFound();
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  return (
    <html lang={lang} className={geist.variable} data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">{dict.site.skip}</a>
        <SiteNav lang={lang} site={dict.site} labels={dict.lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
