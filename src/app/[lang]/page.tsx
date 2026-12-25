import { getAllApps } from "@/lib/apps";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Hero, Featured, Projects, Channels, About } from "@/components/Portfolio";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Home({ params }: {params: Promise<{lang:string}>}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const shared = { dict, apps: getAllApps(lang), base: "/" + lang };

  return (
    <main className="container" id="main">
      <Hero site={dict.site}/>
      <Featured {...shared}/>
      <Projects {...shared}/>
      <Channels {...shared}/>
      <About site={dict.site}/>
    </main>
  );
}
