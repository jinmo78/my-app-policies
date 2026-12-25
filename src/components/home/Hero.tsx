import type { Dictionary } from "@/lib/dictionary";
import HeroLine from "./HeroLine";
import styles from "./home.module.css";

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section id="top" data-nav="home" className={`container ${styles.hero}`}>
      <h1 className={styles.heroTitle} lang="en">
        {["Building ideas", "into digital", "experiences."].map((line) => (
          <span key={line} className={styles.heroMask}>
            <span>{line} </span>
          </span>
        ))}
      </h1>
      <HeroLine labels={dict.site.line} />
      <div className={styles.heroFoot}>
        <p className={styles.heroLead}>{dict.site.heroLead}</p>
        <p className={styles.heroBody}>{dict.site.heroBody}</p>
        <div className={styles.heroActions}>
          <a href="#work" className="btn btn-primary">
            {dict.site.explore}
          </a>
          <a href="#about" className="btn">
            {dict.site.aboutMe}
          </a>
        </div>
      </div>
    </section>
  );
}
