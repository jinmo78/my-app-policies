import Image from "next/image";
import Link from "next/link";
import StatusTag from "@/components/StatusTag";
import type { AppConfig } from "@/lib/apps";
import { featuredIds, getCategory, getPlatforms, getShots } from "@/lib/catalog";
import { t, type Dictionary } from "@/lib/dictionary";
import styles from "./home.module.css";

type Props = { apps: AppConfig[]; base: string; dict: Dictionary };

export default function Featured({ apps, base, dict }: Props) {
  const featured = featuredIds
    .map((id) => apps.find((app) => app.id === id))
    .filter((app): app is AppConfig => Boolean(app));

  return (
    <section id="work" data-nav="home" className={`container ${styles.section}`}>
      <h2 className={styles.sectionTitle}>{dict.site.featured}</h2>
      <div className={styles.bento}>
        {featured.map((app) => {
          const links = [
            app.serviceUrl && { href: app.serviceUrl, label: dict.app.serviceBtn },
            app.appStoreUrl && { href: app.appStoreUrl, label: "App Store" },
            app.playStoreUrl && { href: app.playStoreUrl, label: "Google Play" },
          ].filter((link): link is { href: string; label: string } => Boolean(link));
          return (
            <article key={app.id} className={`${styles.feature} reveal`} data-id={app.id}>
              <div className={styles.featureText}>
                <p className={styles.meta}>
                  <StatusTag app={app} dict={dict} />
                  <span>{[dict.site.categories[getCategory(app)], ...getPlatforms(app)].join(" · ")}</span>
                </p>
                <h3>
                  <Link href={`${base}/apps/${app.id}`} className="stretched">
                    {app.name}
                  </Link>
                </h3>
                <p className={styles.featureSlogan}>{app.slogan}</p>
                <div className={styles.featureLinks}>
                  {links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
                      {link.label}
                      <span className="sr-only">
                        {" "}
                        {app.name}, {dict.site.newTab}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className={styles.featureShots}>
                {getShots(app.id).map((shot) => (
                  <Image
                    key={shot.src}
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 860px) 45vw, 280px"
                    alt={t(dict.site.screenAlt, { name: app.name })}
                  />
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
