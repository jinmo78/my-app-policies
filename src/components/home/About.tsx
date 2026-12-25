import type { Dictionary } from "@/lib/dictionary";
import styles from "./home.module.css";

export default function About({ dict, email }: { dict: Dictionary; email?: string }) {
  return (
    <section id="about" data-nav="about" className={`container ${styles.about}`}>
      <h2 className={styles.aboutTitle}>{dict.site.aboutTitle}</h2>
      <p className={styles.roles} lang="en">
        Independent Developer, Indie Maker, AI Builder, Digital Creator
      </p>
      <dl className={styles.activities}>
        {dict.site.activities.map((item) => (
          <div key={item.title} className="reveal">
            <dt>{item.title}</dt>
            <dd>{item.desc}</dd>
            <dd className={styles.skills}>{item.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
      {email && (
        <p className={styles.contact}>
          <span>{dict.site.contact}</span>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      )}
    </section>
  );
}
