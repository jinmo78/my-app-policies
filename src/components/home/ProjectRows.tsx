import Image from "next/image";
import ProjectArt from "@/components/ProjectArt";
import StatusTag from "@/components/StatusTag";
import type { AppConfig } from "@/lib/apps";
import { getAvatar, getShots, type Category } from "@/lib/catalog";
import type { Dictionary } from "@/lib/dictionary";
import { PrimaryLink, SecondaryLink } from "./ProjectLinks";
import styles from "./home.module.css";

type Props = { category: Category; apps: AppConfig[]; base: string; dict: Dictionary };

export default function ProjectRows({ category, apps, base, dict }: Props) {
  return (
    <div id={`list-${category}`} className={styles.group}>
      <div className={styles.groupHead}>
        <h3>{dict.site.categories[category]}</h3>
        <p>{dict.site.categoryNotes[category]}</p>
      </div>
      <ul className={styles.rows}>
        {apps.map((app) => {
          const image = getAvatar(app.id) ?? getShots(app.id)[0];
          return (
            <li key={app.id} className={`${styles.row} reveal`}>
              <div className={styles.thumb}>
                {image ? (
                  <Image src={image.src} width={image.width} height={image.height} sizes="112px" alt="" />
                ) : (
                  <ProjectArt id={app.id} icon={app.icon} />
                )}
              </div>
              <div className={styles.rowText}>
                <h4>
                  <PrimaryLink app={app} base={base} dict={dict} />
                </h4>
                <p>{app.slogan}</p>
              </div>
              <div className={styles.rowSide}>
                <StatusTag app={app} dict={dict} />
                <SecondaryLink app={app} base={base} dict={dict} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
