/* eslint-disable @next/next/no-img-element -- static WordPress uploads, matching the rest of the site */
import Link from "next/link";
import { Lines, delay } from "@/components/motion/lines";
import styles from "./site.module.css";

type PageHeroProps = {
  title: string;
  description: string;
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Decorative photo shown beside the copy. */
  image?: string;
  /** Adds a Services crumb between Home and the page. */
  service?: boolean;
};

export function PageHero({ title, description, eyebrow, image, service = false }: PageHeroProps) {
  return (
    <header className={`${styles.pageHero} ${image ? styles.pageHeroWithImage : ""}`}>
      <div data-hero-copy data-load className={styles.pageHeroCopy}>
        <nav data-load-item style={delay(0)} aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li><Link href="/">Home</Link></li>
            {service && <li><Link href="/services">Services</Link></li>}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        {eyebrow && <p data-load-item style={delay(100)} className={`${styles.pageHeroEyebrow} m-eyebrow`}>{eyebrow}</p>}
        <h1><Lines>{[title]}</Lines></h1>
        <p data-load-item style={delay(550)} className={styles.pageHeroLead}>{description}</p>
      </div>
      {image && (
        <div data-load-media className={styles.pageHeroMedia}>
          <img data-parallax="0.15" src={image} alt="" fetchPriority="high" decoding="async" />
        </div>
      )}
    </header>
  );
}
