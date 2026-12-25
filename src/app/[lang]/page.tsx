import { notFound } from "next/navigation";
import About from "@/components/home/About";
import Channels from "@/components/home/Channels";
import Featured from "@/components/home/Featured";
import Games from "@/components/home/Games";
import Hero from "@/components/home/Hero";
import ProjectRows from "@/components/home/ProjectRows";
import styles from "@/components/home/home.module.css";
import { getAllApps } from "@/lib/apps";
import { categories, getCategory, type Category } from "@/lib/catalog";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const apps = getAllApps(lang);
  const base = `/${lang}`;
  const inCategory = (category: Category) => apps.filter((app) => getCategory(app) === category);
  const shared = { base, dict };

  return (
    <main id="main">
      <Hero dict={dict} />
      <Featured apps={apps} {...shared} />

      <section id="apps" data-nav="apps" className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{dict.site.index}</h2>
          <p>{dict.home.description}</p>
        </div>
        <nav className={styles.chips} aria-label={dict.site.indexLabel}>
          {categories.map((category) => (
            <a key={category} href={category === "games" ? "#games" : `#list-${category}`}>
              {dict.site.categories[category]} <span>{inCategory(category).length}</span>
            </a>
          ))}
        </nav>
        <ProjectRows category="apps" apps={inCategory("apps")} {...shared} />
        <ProjectRows category="web" apps={inCategory("web")} {...shared} />
      </section>

      <Games apps={inCategory("games")} {...shared} />

      <section data-nav="content" className={`container ${styles.section}`}>
        <ProjectRows category="tools" apps={inCategory("tools")} {...shared} />
      </section>

      <Channels apps={apps} {...shared} />
      <About dict={dict} email={apps.find((app) => app.supportEmail)?.supportEmail} />
    </main>
  );
}
