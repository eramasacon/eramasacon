import { homeMetrics } from "@/content/home-metrics";
import { delay } from "@/components/motion/lines";
import styles from "./key-metrics.module.css";

export function KeyMetrics() {
  return (
    <section data-reveal className={styles.section} aria-label="Eram Asacon in numbers">
      <p data-r className={`${styles.eyebrow} m-rule`}>ERAM ASACON IN NUMBERS</p>
      <dl className={styles.metrics}>
        {homeMetrics.map(({ value, label }, i) => (
          <div data-r style={delay(150 + i * 120)} className={styles.metric} key={label}>
            <dt>{label}</dt>
            <dd data-count={value}>{value}<span>+</span></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
