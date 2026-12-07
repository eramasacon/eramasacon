/* eslint-disable @next/next/no-img-element -- original local WordPress assets */
import { ArrowIcon } from "@/components/site/arrow-icon";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ProjectCta } from "@/components/site/project-cta";
import { WhyUs } from "./sections/why-us";
import { KeyMetrics } from "./sections/key-metrics";
import styles from "./redesign.module.css";
import { Lines, delay } from "@/components/motion/lines";
import { PageMotion } from "@/components/motion/site-motion";

const services = [
  ["HVAC Contracting", "hvac-contracting", "Efficient, customized solutions for comfort, air quality, and energy efficiency.", "/wp-content/uploads/2025/02/2149366668-1-768x512.jpg", "Technicians installing an indoor HVAC unit"],
  ["Electrical & instrumentation", "electrical-and-instrumentation", "Specialized testing, switchgear services, and automation solutions.", "/wp-content/uploads/2025/02/1273-1-768x512.jpg", "Technician wiring an electrical control panel"],
  ["MEP Design", "mep-design-consultancy", "Integrated design and detailed drawings, from planning to installation.", "/wp-content/uploads/2025/02/29304-1-768x512.jpg", "Engineer reviewing a 3D building systems model"],
  ["Firefighting", "firefighting", "Fire detection, suppression, installation, and ongoing support.", "/wp-content/uploads/2025/02/2359-1-768x512.jpg", "Red fire sprinkler pipework installed along a ceiling"],
  ["Fabrication", "fabrication", "Duct fabrication, turnery products, and steel structures.", "/images/services/duct-fabrication-line.webp", "Sheet-metal duct fabrication line in the workshop"],
  ["Cleaning services", "cleaning-services", "Duct cleaning, enzymatic coil cleaning, and probiotic surface cleaning.", "/wp-content/uploads/2025/03/3334182-768x511.webp", "Technician cleaning an air duct grille"],
];
const serviceIcons = [
  "M4 13h19a4 4 0 1 0-4-4 M4 19h23 M4 25h13a4 4 0 1 0-4 4 M4 7h7",
  "M18 3 7 18h8l-1 11 11-16h-8l1-10Z",
  "M5 5h22v22H5z M5 13h22 M15 13v14 M10 5v4 M20 5v4 M5 21h5",
  "M17 3c2 7 9 9 9 16a10 10 0 0 1-20 0c0-4 2-7 5-10 0 5 2 6 3 6 3-3 4-7 3-12Z M16 19c-3 3-4 4-4 6a4 4 0 0 0 8 0c0-2-2-4-4-6Z",
  "m16 3 12 7v13l-12 7-12-7V10l12-7Z M4 10l12 7 12-7 M16 17v13 M10 7l12 7",
  "m20 3 1.5 4.5L26 9l-4.5 1.5L20 15l-1.5-4.5L14 9l4.5-1.5L20 3Z M9 14l1.5 4.5L15 20l-4.5 1.5L9 26l-1.5-4.5L3 20l4.5-1.5L9 14Z M24 21v8 M20 25h8",
];

const quoteWords = "“From design to installation, Eram Asacon delivered top-tier MEP services. Their proactive support and industry compliance made our project hassle-free.”".split(" ");

const clients = [
  [
    "Saudi Aramco",
    "/wp-content/uploads/2026/02/cdnlogo.com_saudi-aramco-2048x2048-1-e1770540169432.webp"
  ],
  [
    "Royal Commission for Jubail and Yanbu",
    "/wp-content/uploads/2026/02/Logo_Royal_Commission_for_Jubail_Yanbu-e1770540261390.webp"
  ],
  [
    "Client logo 3",
    "/wp-content/uploads/2026/02/download-9.webp"
  ],
  [
    "TAQA",
    "/wp-content/uploads/2026/02/taqa-logo-1-copy.webp"
  ],
  [
    "Client logo 5",
    "/wp-content/uploads/2026/02/GS-Inima-web-scaled.webp"
  ],
  [
    "Client logo 6",
    "/wp-content/uploads/2025/04/Frame-2147226758-e1744886767824.png"
  ],
  [
    "Acciona",
    "/wp-content/uploads/2026/02/acciona-agua-logo-removebg-preview.webp"
  ],
  [
    "Siemens",
    "/wp-content/uploads/2026/02/Siemens_252x126-1.webp"
  ],
  [
    "Client logo 9",
    "/wp-content/uploads/2025/04/images-6-e1744885198560.png"
  ],
  [
    "Client logo 10",
    "/wp-content/uploads/2026/02/PikPng.com_febreze-logo-png_5424021.webp"
  ],
  [
    "Client logo 11",
    "/wp-content/uploads/2026/02/16ef5d64-6fc6-4310-86f1-463b70dfd951.webp"
  ],
  [
    "Sinopec",
    "/wp-content/uploads/2025/03/Sinopec-Logo.wine_.png"
  ],
  [
    "Client logo 13",
    "/wp-content/uploads/2026/02/cdbc6088b3c124acd85ec84e7591f421.webp"
  ],
  [
    "Client logo 14",
    "/wp-content/uploads/2026/02/SWA-1.webp"
  ],
  [
    "Client logo 15",
    "/wp-content/uploads/2026/02/NGRID.webp"
  ],
  [
    "Client logo 16",
    "/wp-content/uploads/2026/02/saudi-electricity-company-logo-png_seeklogo-122931-e1770540306866.webp"
  ],
  [
    "Client logo 17",
    "/wp-content/uploads/2025/04/logo-sipchem.png"
  ],
  [
    "Client logo 18",
    "/wp-content/uploads/2025/03/chemanol_0-removebg-preview.png"
  ],
  [
    "Client logo 19",
    "/wp-content/uploads/2026/02/20231210053721Worley_Logo.webp"
  ],
  [
    "Client logo 20",
    "/wp-content/uploads/2026/02/1184811.jpeg-1.webp"
  ],
  [
    "Client logo 21",
    "/wp-content/uploads/2026/02/ltgrouplogo-removebg-preview.webp"
  ],
  [
    "Client logo 22",
    "/wp-content/uploads/2025/03/a9a596d80212adc4db76719dea5d06d3.png"
  ],
  [
    "Client logo 23",
    "/wp-content/uploads/2025/04/1574965426370-removebg-preview.png"
  ],
  [
    "Client logo 24",
    "/wp-content/uploads/2025/04/McDermott_Technology_Logo.jpg"
  ]
];

export function HomePage() {
  return (
    <main data-home id="content" tabIndex={-1} className={styles.home}>
      <PageMotion />
      <section className={styles.hero} aria-labelledby="home-title">
        <img data-parallax="0.3" className={`${styles.heroImage} m-hero-img`} src="/images/site/hero-chiller-plant.webp" srcSet="/images/site/hero-chiller-plant-1024.webp 1024w, /images/site/hero-chiller-plant.webp 2048w" sizes="100vw" width="2048" height="1536" alt="Eram Asacon chilled water plant with air-cooled chillers and insulated pipework" fetchPriority="high" />
        <div data-hero-copy data-load className={styles.heroContent}>
          <p data-load-item style={delay(0)} className={styles.eyebrow}>ERAM ASACON · CONTRACTING</p>
          <h1 id="home-title"><Lines>{["Building efficiency.", <span key="a">From start to finish.</span>]}</Lines></h1>
          <p data-load-item style={delay(650)} className={styles.lead}>Complete MEP and HVAC solutions, covering design, fabrication, installation, and ongoing maintenance.</p>
          <div data-load-item style={delay(800)} className={styles.actions}><Link className={styles.primary} href="/services">Explore our services <span aria-hidden="true"><ArrowIcon /></span></Link><Link className={styles.lightLink} href="/portfolio-2">View our projects <span aria-hidden="true"><ArrowIcon direction="right" /></span></Link></div>
        </div>
        <div data-load-item style={delay(1000)} className={styles.heroBottom}><span>ENGINEERED FOR PERFORMANCE</span><a href="#expertise">Discover what we do <span aria-hidden="true"><ArrowIcon direction="down" /></span></a></div>
      </section>
      <section className={styles.clients} aria-label="Our clients">
        <div data-reveal data-r className={styles.clientIntro}>
          <p>Working with<br /><strong>industry leaders.</strong></p>
        </div>
        <div className={styles.logoViewport} tabIndex={0} role="region" aria-label="Client logos. Focus to pause; scroll horizontally to explore.">
          <div className={styles.logoTrack}>
            {[0, 1].map((copy) => <div className={styles.logoGroup} key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {clients.map(([name, src]) => <img key={src} src={src} alt={copy === 0 ? name : ""} width="150" height="80" loading="lazy" decoding="async" />)}
            </div>)}
          </div>
        </div>
      </section>
      <section id="expertise" className={styles.services} aria-labelledby="services-title">
        <div data-reveal className={styles.sectionHead}>
          <div>
            <p data-r className={styles.eyebrow}>01 / OUR EXPERTISE</p>
            <h2 id="services-title"><Lines>{["One partner.", <span key="a">Every essential system.</span>]}</Lines></h2>
          </div>
          <div data-r style={delay(250)} className={styles.servicesIntro}>
            <p>From design to ongoing care, explore the specialist services that keep your buildings working at their best.</p>
            <Link className={styles.textLink} href="/services">Explore all services <span aria-hidden="true"><ArrowIcon /></span></Link>
          </div>
        </div>
        <div className={styles.serviceGrid}>
          {services.map(([title, slug, copy, image, imageAlt], i) => (
            <Link data-reveal data-r style={delay((i % 3) * 120)} className={styles.serviceCard} key={slug} href={`/${slug}`}>
              <div className={`${styles.serviceMedia} m-card-media`}>
                <img src={image} alt={imageAlt} width="768" height="512" loading="lazy" decoding="async" />
              </div>
              <div className={styles.cardTop}>
                <span className={styles.serviceIcon} aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={serviceIcons[i]} />
                  </svg>
                </span>
                <span className={styles.serviceIndex} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className={styles.serviceAction}>Explore service <span aria-hidden="true"><ArrowIcon /></span></span>
            </Link>
          ))}
        </div>
      </section>
      <section data-reveal className={styles.intro}>
        <div><p data-r className={styles.eyebrow}>02 / WHO WE ARE</p><h2><Lines>{["Engineering excellence.", <span key="a">Complete solutions.</span>]}</Lines></h2></div>
        <div data-r style={delay(300)}><p>Complete MEP and HVAC solutions that bring design, fabrication, installation, and maintenance together. We focus on efficient systems, reliable performance, and long-term support.</p><Link className={styles.textLink} href="/about-us">Get to know Eram Asacon <span aria-hidden="true"><ArrowIcon /></span></Link></div>
      </section>
      <KeyMetrics />
      <section data-reveal className={styles.project}>
        <div data-r="wipe" className={`${styles.projectImage} m-project-frame`}><img data-parallax="0.1" src="/images/site/site-team-ductwork.webp" alt="Eram Asacon site team inspecting large ductwork installation" loading="lazy" width="1400" height="1050" /></div>
        <div className={styles.projectCopy}><p data-r style={delay(300)} className={styles.eyebrow}>03 / OUR WORK</p><h2><Lines>{["Expertise put", "into practice."]}</Lines></h2><p data-r style={delay(500)}>Explore our projects and the engineering services behind them, from construction and fabrication to complete building systems.</p><Link data-r style={delay(650)} className={styles.primary} href="/portfolio-2">Explore our projects <span aria-hidden="true"><ArrowIcon /></span></Link></div>
      </section>
      <WhyUs />
      <section data-reveal className={styles.quote} aria-label="Client testimonial"><p data-r className={styles.eyebrow}>IN OUR CLIENTS’ WORDS</p><blockquote data-words style={{ "--n": quoteWords.length } as CSSProperties}>{quoteWords.map((word, i) => <span className="m-word" style={{ "--i": i } as CSSProperties} key={i}>{word}{" "}</span>)}</blockquote><p data-r style={delay(200)}><strong>Subin</strong><span>Client</span></p></section>
      <ProjectCta />
    </main>
  );
}
