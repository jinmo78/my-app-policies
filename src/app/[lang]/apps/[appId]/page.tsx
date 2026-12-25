import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectArt from "@/components/ProjectArt";
import StatusTag from "@/components/StatusTag";
import { getAllApps, getAppById } from "@/lib/apps";
import { getCategory, getNavKey, getPlatforms, getShots } from "@/lib/catalog";
import { getDictionary, t } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ lang: string; appId: string }>;
};

export async function generateStaticParams() {
  const apps = getAllApps("ko");
  return locales.flatMap((lang) =>
    apps.map((app) => ({
      lang,
      appId: app.id,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: langParam, appId } = await params;
  if (!isLocale(langParam)) return { title: "App Not Found" };
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  if (!app) return { title: "App Not Found" };
  return {
    title: `${app.name} - ${dict.app.officialIntro}`,
    description: `${app.name} (${app.slogan}): ${app.desc}`,
  };
}

export default async function AppPage({ params }: Props) {
  const { lang: langParam, appId } = await params;
  if (!isLocale(langParam)) notFound();
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  const base = `/${lang}`;

  if (!app) notFound();

  const shots = getShots(app.id);
  const wide = shots.some((shot) => shot.width > shot.height);
  const links = [
    app.serviceUrl && { href: app.serviceUrl, label: dict.app.serviceBtn },
    app.appStoreUrl && { href: app.appStoreUrl, label: dict.app.appStore },
    app.playStoreUrl && { href: app.playStoreUrl, label: dict.app.playStore },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <main id="main" className="container">
      <Link href={`${base}#${getNavKey(app)}`} className="back-link">
        {dict.site.backToAll}
      </Link>

      <section className={`${styles.hero} ${wide ? styles.heroWide : ""}`}>
        <div className={styles.intro}>
          <p className={styles.meta}>
            <StatusTag app={app} dict={dict} />
            <span>{[dict.site.categories[getCategory(app)], ...getPlatforms(app)].join(" · ")}</span>
          </p>
          <h1>{app.name}</h1>
          <p className={styles.slogan}>{app.slogan}</p>
          <p className={styles.desc}>{app.desc}</p>
          {links.length > 0 && (
            <div className={styles.actions}>
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={index === 0 ? "btn btn-primary" : "btn"}
                >
                  {link.label}
                  <span className="sr-only"> ({dict.site.newTab})</span>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className={styles.shots} data-count={shots.length}>
          {shots.length > 0 ? (
            shots.map((shot, index) => (
              <Image
                key={shot.src}
                src={shot.src}
                width={shot.width}
                height={shot.height}
                sizes={wide ? "(max-width: 860px) 92vw, 1136px" : "(max-width: 860px) 50vw, 280px"}
                loading={index === 0 ? "eager" : "lazy"}
                alt={t(dict.app.previewAlt, { name: app.name })}
              />
            ))
          ) : (
            <ProjectArt id={app.id} icon={app.icon} />
          )}
        </div>
      </section>

      <section className={styles.block}>
        <h2>{dict.app.featuresTitle}</h2>
        <dl className={styles.features}>
          {app.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {app.policies !== false && (
        <section className={styles.block}>
          <h2>{dict.app.policyTitle}</h2>
          <div>
            <p className={styles.note}>{dict.app.policyDesc}</p>
            <div className={styles.policyLinks}>
              <Link href={`${base}/apps/${app.id}/privacy`}>{dict.app.privacyBtn}</Link>
              <Link href={`${base}/apps/${app.id}/terms`}>{dict.app.termsBtn}</Link>
            </div>
          </div>
        </section>
      )}

      {(app.operator || app.supportEmail) && (
        <section className={styles.block}>
          <h2>{dict.app.supportTitle}</h2>
          <div className={styles.support}>
            {app.operator && (
              <p>
                <span>{dict.app.operatorLabel}</span>
                {app.operator}
              </p>
            )}
            {app.supportEmail && (
              <p>
                <span>{dict.app.emailLabel}</span>
                <a href={`mailto:${app.supportEmail}`}>{app.supportEmail}</a>
              </p>
            )}
            {app.ageNote && <p className={styles.note}>{app.ageNote}</p>}
          </div>
        </section>
      )}
    </main>
  );
}
