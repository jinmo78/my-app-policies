import type { Dictionary } from "@/lib/dictionary";
import styles from "./home.module.css";

/** 엉킨 생각이 한 줄로 풀려 앱, 웹, 게임 모양이 되는 선. 빌드할 때 한 번만 계산한다. */
function buildPath(): string {
  const points: string[] = [];
  const steps = 260;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const size = Math.pow(1 - t, 0.7);
    const angle = t * Math.PI * 2 * 8.5;
    const x = 78 + t * 330 + Math.sin(angle) * 74 * size + Math.sin(angle * 0.37) * 26 * size;
    const y = 158 - 62 * size + Math.cos(angle * 1.13) * 66 * size + Math.sin(angle * 0.61) * 22 * size;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return (
    `M${points.join("L")}` +
    "L470 158V32q0-14 14-14h54q14 0 14 14v126H470H650" +
    "V54q0-12 12-12h196q12 0 12 12v104H650H980" +
    "V36L1086 97L980 158H1190"
  );
}

const path = buildPath();

export default function HeroLine({ labels }: { labels: Dictionary["site"]["line"] }) {
  return (
    <div className={styles.line} aria-hidden="true">
      <svg viewBox="0 0 1200 190">
        <path className={styles.stroke} d={path} pathLength={1} />
        <path className={styles.detail} d="M500 142h22M650 70h220M664 56h.1M676 56h.1M688 56h.1" />
      </svg>
      <span style={{ left: "1%" }}>{labels.idea}</span>
      <span style={{ left: "39.2%" }}>{labels.app}</span>
      <span style={{ left: "54.2%" }}>{labels.web}</span>
      <span style={{ left: "81.7%" }}>{labels.game}</span>
    </div>
  );
}
