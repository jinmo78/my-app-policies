import Image from "next/image";
import ProjectArt from "@/components/ProjectArt";
import StatusTag from "@/components/StatusTag";
import type { AppConfig } from "@/lib/apps";
import { getShots } from "@/lib/catalog";
import type { Dictionary } from "@/lib/dictionary";
import { PrimaryLink, SecondaryLink } from "./ProjectLinks";
import styles from "./home.module.css";

type Props = { apps: AppConfig[]; base: string; dict: Dictionary };

export default function Games({ apps, base, dict }: Props) {
  return (
    <section id="games" data-nav="games" className={`container ${styles.section}`}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>{dict.site.categories.games}</h2>
        <p>{dict.site.categoryNotes.games}</p>
      </div>
      <div className={styles.games}>
        {apps.map((app) => {
          const shot = getShots(app.id)[0];
          return (
            <article key={app.id} className={`${styles.game} reveal`}>
              <div className={styles.poster}>
                {shot ? (
                  <Image src={shot.src} width={shot.width} height={shot.height} sizes="(max-width: 860px) 92vw, 660px" alt="" />
                ) : (
                  <ProjectArt id={app.id} icon={app.icon} />
                )}
              </div>
              <div className={styles.gameText}>
                <h3>
                  <PrimaryLink app={app} base={base} dict={dict} />
                </h3>
                <StatusTag app={app} dict={dict} />
                <p>{app.slogan}</p>
                <SecondaryLink app={app} base={base} dict={dict} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
