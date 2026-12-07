/* eslint-disable @next/next/no-img-element -- existing local imagery */
import { ArrowIcon } from "@/components/site/arrow-icon";
import Link from "next/link";
import { Banner } from "./sections/banner";
import { ProjectCta } from "@/components/site/project-cta";
import { KeyMetrics } from "@/components/home/sections/key-metrics";
import { PresenceMap } from "./presence-map";
import { Lines, delay } from "@/components/motion/lines";
import { PageMotion } from "@/components/motion/site-motion";
import styles from "@/components/site/interior.module.css";

const groupMetrics = [["Workers employed", 6, "k+"], ["Projects completed", 20, "k+"], ["Global locations", 14, "+"]] as const;

export function AboutPage() {
  return (
    <main id="content" tabIndex={-1} className={styles.page}>
      <PageMotion />
      <Banner />
      <section data-reveal className={styles.split} aria-labelledby="about-intro-title">
        <div><p data-r className={styles.eyebrow}>WHO WE ARE</p><h2 id="about-intro-title"><Lines>{["Engineering excellence.", "Complete solutions."]}</Lines></h2><p data-r style={delay(300)}>Eram Asacon delivers expert construction, MEP, and HVAC solutions, ensuring efficiency, compliance, and long-term reliability. From design to maintenance, we provide seamless, high-performance systems designed to meet industry standards and evolving client needs.</p>
          <ul data-r style={delay(420)}><li>Integrated MEP solutions ensuring efficiency, safety, and compliance.</li><li>Innovative HVAC and duct systems for superior performance.</li></ul>
          <Link data-r style={delay(540)} className={styles.button} href="/services">Explore our services <span aria-hidden="true"><ArrowIcon /></span></Link>
        </div>
        <div data-r="wipe" style={delay(150)} className="m-frame"><img src="/images/site/about-ahu-installation.webp" alt="Air handling units and ductwork installed by Eram Asacon" width="1400" height="1050" /></div>
      </section>
      <KeyMetrics />
      <section data-reveal className={`${styles.split} ${styles.global}`} aria-labelledby="global-title">
        <div data-r="left"><PresenceMap /></div>
        <div><p data-r className={styles.eyebrow}>ERAM HOLDINGS</p><h2 id="global-title"><Lines>{["Global presence.", "Shared expertise."]}</Lines></h2><p data-r style={delay(300)}>Eram Holdings, since its humble beginning in the 1990s, has experienced significant growth under the charismatic leadership team. Today, we have expanded into a business conglomerate operating nine business verticals with headquarters in Saudi Arabia, regional offices in India and the UAE, and over 150 offices spread across 16 countries in Asia and Europe.</p><p data-r style={delay(400)}>We have state of art manufacturing units with a dedicated research and development team focused on customising and developing new products. As a preferred technology and engineering partner for our clients, we integrate the latest technologies into our products and pioneer industry and regional initiatives in the countries we operate.</p>
          <dl className={styles.groupMetrics}>{groupMetrics.map(([label, value, suffix], i) => <div data-r style={delay(500 + i * 120)} className="m-rule" key={label}><dt>{label}</dt><dd data-count={value}>{value}<span>{suffix}</span></dd></div>)}</dl>
        </div>
      </section>
      <div data-reveal data-r className={styles.venture}>
        <img src="/images/site/eram-holdings-venture-640.webp" srcSet="/images/site/eram-holdings-venture-640.webp 640w, /images/site/eram-holdings-venture-1280.webp 1280w" sizes="300px" alt="Eram Asacon is a venture of Eram Holdings" width="640" height="322" loading="lazy" />
      </div>
      <section data-reveal className={styles.principles} aria-label="Our mission and vision">
        <article data-r className="m-rule"><p className={styles.eyebrow}>OUR PURPOSE</p><h2><Lines>{["Mission"]}</Lines></h2><p>Delivering comprehensive MEP and HVAC solutions worldwide, including design, fabrication, compliance, and maintenance. Our global presence ensures industry-compliant, efficient, and reliable services, tailored to meet the diverse needs of our clients.</p></article>
        <article data-r style={delay(150)} className="m-rule"><p className={styles.eyebrow}>OUR AMBITION</p><h2><Lines>{["Vision"]}</Lines></h2><p>To be a global leader in innovative, efficient, and sustainable MEP and HVAC solutions, enhancing infrastructure, optimizing performance, and meeting evolving client and community needs with excellence.</p></article>
      </section>
      <ProjectCta />
    </main>
  );
}
