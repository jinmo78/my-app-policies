import Image from "next/image";
import type { AppConfig } from "@/lib/apps";
import { getAvatar, getShots } from "@/lib/catalog";
import { t, type Dictionary } from "@/lib/dictionary";
import { PrimaryLink, SecondaryLink } from "./ProjectLinks";
import styles from "./home.module.css";

type Props = { apps: AppConfig[]; base: string; dict: Dictionary };

/** 음악 자체가 작품인 채널은 "Other Creative Projects"로 나눈다. */
const creativeIds = ["frequency"];

function Channel({ app, base, dict, music }: Omit<Props, "apps"> & { app: AppConfig; music?: boolean }) {
  const avatar = getAvatar(app.id);
  return (
    <article className={`${styles.channel} ${music ? styles.music : ""} reveal`} data-id={app.id}>
      <div className={styles.videos}>
        {getShots(app.id).map((shot) => (
          <Image
            key={shot.src}
            src={shot.src}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 860px) 60vw, 420px"
            alt={t(dict.site.screenAlt, { name: app.name })}
          />
        ))}
      </div>
      <div className={styles.channelText}>
        {avatar && <Image src={avatar.src} width={avatar.width} height={avatar.height} sizes="72px" alt="" className={styles.avatar} />}
        <div>
          <h4>
            <PrimaryLink app={app} base={base} dict={dict} />
          </h4>
          <p>{app.slogan}</p>
          <SecondaryLink app={app} base={base} dict={dict} />
        </div>
      </div>
    </article>
  );
}

export default function Channels({ apps, base, dict }: Props) {
  const other = apps.filter((app) => creativeIds.includes(app.id));
  const youtube = apps.filter((app) => app.linkType === "youtube" && !creativeIds.includes(app.id));
  const blogs = apps.filter((app) => app.linkType === "blog");
  const shared = { base, dict };

  return (
    <section id="content" data-nav="content" className={styles.paper}>
      <div className="container">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{dict.site.content}</h2>
          <p>{dict.site.contentNote}</p>
        </div>

        <h3 className={styles.kind}>{dict.site.channelTypes.youtube}</h3>
        <div className={styles.channels}>
          {youtube.map((app) => (
            <Channel key={app.id} app={app} {...shared} />
          ))}
        </div>

        <h3 className={styles.kind}>{dict.site.channelTypes.blog}</h3>
        <div className={styles.blogs}>
          {blogs.map((app) => {
            const image = getShots(app.id)[0];
            return (
              <article key={app.id} className={`${styles.blog} reveal`}>
                <div>
                  <h4>
                    <PrimaryLink app={app} base={base} dict={dict} />
                  </h4>
                  <p>{app.desc}</p>
                  <SecondaryLink app={app} base={base} dict={dict} />
                </div>
                {image && <Image src={image.src} width={image.width} height={image.height} sizes="180px" alt="" />}
              </article>
            );
          })}
        </div>

        <h3 className={styles.kind}>{dict.site.channelTypes.other}</h3>
        {other.map((app) => (
          <Channel key={app.id} app={app} music {...shared} />
        ))}
      </div>
    </section>
  );
}
