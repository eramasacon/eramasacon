// Project list from the original WordPress projects page (page 2739).
// Photos are the 768px uploads that page displayed.

export type Sector = "hvac" | "electrical" | "water";

export type Project = {
  title: string;
  sector: Sector;
  /** Who engaged Eram Asacon, usually the main contractor. */
  client?: string;
  /** The facility owner or end client. */
  owner?: string;
  location: string;
  photos: { src: string; width: number; height: number }[];
};

export const sectors: { id: Sector; label: string }[] = [
  { id: "hvac", label: "HVAC" },
  { id: "electrical", label: "Electrical & power" },
  { id: "water", label: "Water & desalination" },
];

export const projects: Project[] = [
  {
    title: "Design and Construction of Sea Water Cooling (SWC) System - Phase 1",
    sector: "water",
    client: "China Harbour Engineering Co Ltd",
    owner: "Royal Commission",
    location: "Jazan",
    photos: [
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-07-at-4.47.57-PM-2-768x346.jpeg", width: 768, height: 346 },
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-07-at-4.48.01-PM-1-768x346.jpeg", width: 768, height: 346 },
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-07-at-4.47.58-PM-1-768x576.jpeg", width: 768, height: 576 },
    ],
  },
  {
    title: "Zuluf Water Treatment Plant",
    sector: "water",
    client: "Fisia Italimpianti",
    owner: "Saudi Aramco",
    location: "Zuluf",
    photos: [
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-08-at-5.33.06-PM-3-768x432.jpeg", width: 768, height: 432 },
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-08-at-5.33.08-PM-768x432.jpeg", width: 768, height: 432 },
      { src: "/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-08-at-5.33.05-PM-768x1024.jpeg", width: 768, height: 1024 },
    ],
  },
  {
    title: "Replacement of Ended Lifetime Technologies and Assets for Shuqaiq Phase 1 Desalination Plant",
    sector: "water",
    client: "Acciona - RTCC (JV)",
    owner: "SWCC",
    location: "Shuqaiq",
    photos: [
      { src: "/wp-content/uploads/2026/04/IMG_20240507_123630-768x578.jpg", width: 768, height: 578 },
      { src: "/wp-content/uploads/2026/04/IMG_20240507_123831-scaled.jpg", width: 2560, height: 1928 },
      { src: "/wp-content/uploads/2026/04/IMG_20240507_132445-768x1024.jpg", width: 768, height: 1024 },
    ],
  },
  {
    title: "Al-Khobar 2 Seawater Reverse Osmosis Desalination Plant",
    sector: "water",
    client: "Acciona - RTCC (JV)",
    owner: "SWCC",
    location: "Al Khobar",
    photos: [
      { src: "/wp-content/uploads/2026/04/IMG_20240526_105656-768x578.jpg", width: 768, height: 578 },
      { src: "/wp-content/uploads/2026/04/IMG_20240526_110050-768x578.jpg", width: 768, height: 578 },
      { src: "/wp-content/uploads/2026/04/IMG_20240526_105901-768x578.jpg", width: 768, height: 578 },
    ],
  },
  {
    title: "Shuqaiq 3 Independent Water Project",
    sector: "water",
    client: "Acciona Agua",
    owner: "SWPC",
    location: "Shuqaiq",
    photos: [
      { src: "/wp-content/uploads/2026/02/IMG_3441-768x576.webp", width: 768, height: 576 },
      { src: "/wp-content/uploads/2026/04/IMG_20240903_131304-768x578.jpg", width: 768, height: 578 },
      { src: "/wp-content/uploads/2026/04/IMG_20240903_121028-768x578.jpg", width: 768, height: 578 },
    ],
  },
  {
    title: "Al-Khobar Seawater Reverse Osmosis Desalination Plant",
    sector: "water",
    client: "Acciona Agua",
    owner: "SWCC",
    location: "Al Khobar",
    photos: [
      { src: "/wp-content/uploads/2026/04/IMG20201222125231-768x576.jpg", width: 768, height: 576 },
      { src: "/wp-content/uploads/2026/04/IMG20201222125734-768x576.jpg", width: 768, height: 576 },
      { src: "/wp-content/uploads/2026/04/IMG20201222125107-768x576.jpg", width: 768, height: 576 },
    ],
  },
  {
    title: "Replacement of HVAC Units in Resin 1 & Resin 2",
    sector: "hvac",
    client: "Methanol Chemicals Co",
    owner: "Chemanol",
    location: "Jubail",
    photos: [
      { src: "/images/projects/chemanol-resin-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/chemanol-resin-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/chemanol-resin-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Supply & Installation of PACU Units",
    sector: "hvac",
    client: "Direct Reduction Iron Co",
    owner: "Al-Tuwairqi Holding Co Ltd",
    location: "Dammam",
    photos: [
      { src: "/images/projects/dric-pacu-units-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-pacu-units-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-pacu-units-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Construction of Northern Arabia Area UG Surface Facilities",
    sector: "hvac",
    client: "SA Kenz",
    owner: "Saudi Aramco",
    location: "System B, Turaif",
    photos: [
      { src: "/images/projects/turaif-ug-surface-facilities-1.webp", width: 1024, height: 765 },
      { src: "/images/projects/turaif-ug-surface-facilities-2.webp", width: 1024, height: 765 },
      { src: "/images/projects/turaif-ug-surface-facilities-3.webp", width: 1024, height: 765 },
    ],
  },
  {
    title: "HVAC System for Upgrade Sulfur Handling and Export Facilities at Berry Gas Plant",
    sector: "hvac",
    client: "M.R. Al Khathlan",
    owner: "Saudi Aramco",
    location: "Jubail",
    photos: [
      { src: "/images/projects/berry-gas-plant-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/berry-gas-plant-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/berry-gas-plant-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Midyan Gas Processing Facilities in Saudi Aramco",
    sector: "hvac",
    client: "L&T Arabia LLC",
    owner: "Saudi Aramco",
    location: "Gayal",
    photos: [
      { src: "/images/projects/midyan-gas-processing-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/midyan-gas-processing-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/midyan-gas-processing-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Al Yaum Tower",
    sector: "hvac",
    client: "ID Works",
    owner: "Worley Parsons",
    location: "Al Khobar",
    photos: [
      { src: "/images/projects/al-yaum-tower-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-yaum-tower-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-yaum-tower-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for New Al-Khishl 132/1 33 kV Substation",
    sector: "hvac",
    client: "Iscosa",
    owner: "SEC",
    location: "Al Khishl",
    photos: [
      { src: "/images/projects/al-khishl-substation-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-khishl-substation-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-khishl-substation-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Hail Substation (380/132/13.8 kV Control Building, Pump & Guard Room)",
    sector: "hvac",
    client: "Siemens",
    owner: "SEC",
    location: "Hail",
    photos: [
      { src: "/images/projects/hail-substation-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/hail-substation-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/hail-substation-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Majestic Tower",
    sector: "hvac",
    client: "ID Works",
    owner: "McDermott",
    location: "Al Khobar",
    photos: [
      { src: "/images/projects/majestic-tower-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/majestic-tower-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/majestic-tower-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Khurais CPF Expansion Project",
    sector: "hvac",
    client: "Saipem",
    owner: "Saudi Aramco",
    location: "Khurais",
    photos: [
      { src: "/images/projects/khurais-cpf-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/khurais-cpf-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/khurais-cpf-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Riviera 1 Compound Project",
    sector: "hvac",
    client: "CRCC",
    owner: "Riviera",
    location: "Al Khobar",
    photos: [
      { src: "/images/projects/riviera-compound-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/riviera-compound-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/riviera-compound-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC (Clean Room) & Plumbing System for Wire & Cable Compounding Plant for Sipchem",
    sector: "hvac",
    client: "Posco",
    owner: "Sipchem",
    location: "Jubail",
    photos: [
      { src: "/images/projects/sipchem-clean-room-hvac-1.webp", width: 1024, height: 765 },
      { src: "/images/projects/sipchem-clean-room-hvac-2.webp", width: 1024, height: 765 },
      { src: "/images/projects/sipchem-clean-room-hvac-3.webp", width: 1024, height: 765 },
    ],
  },
  {
    title: "HVAC System for Security Task Force Training Centre",
    sector: "hvac",
    client: "Al Khodari",
    owner: "MOI",
    location: "Qurayya",
    photos: [
      { src: "/images/projects/security-task-force-centre-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/security-task-force-centre-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/security-task-force-centre-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Electrical Installation of PD System in 22 Substations",
    sector: "electrical",
    owner: "SEC",
    location: "Jamd Area",
    photos: [
      { src: "/images/projects/sec-pd-system-substations-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/sec-pd-system-substations-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/sec-pd-system-substations-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Electrical Works for Assessment Transformers",
    sector: "electrical",
    client: "SABIC - Hadeed",
    owner: "Hadeed",
    location: "Jubail",
    photos: [
      { src: "/images/projects/hadeed-transformer-works-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-transformer-works-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-transformer-works-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Electrical Works for LV Cable Testing",
    sector: "electrical",
    owner: "Sharq",
    location: "Jubail",
    photos: [
      { src: "/images/projects/sharq-lv-cable-testing-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/sharq-lv-cable-testing-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/sharq-lv-cable-testing-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Electrical Works for the Maintenance Vacuum Circuit Breaker",
    sector: "electrical",
    client: "SABIC - Hadeed",
    owner: "Hadeed",
    location: "Jubail",
    photos: [
      { src: "/images/projects/hadeed-vacuum-circuit-breaker-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-vacuum-circuit-breaker-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-vacuum-circuit-breaker-3.webp", width: 765, height: 1024 },
    ],
  },
  {
    title: "Electrical Works for Replacement of NGR",
    sector: "electrical",
    client: "SABIC - Safco",
    owner: "Safco",
    location: "Jubail",
    photos: [
      { src: "/images/projects/safco-ngr-replacement-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/safco-ngr-replacement-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/safco-ngr-replacement-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Substation 3 in Sipchem",
    sector: "hvac",
    client: "Siemens",
    owner: "Sipchem",
    location: "Jubail",
    photos: [
      { src: "/images/projects/sipchem-substation-3-hvac-1.webp", width: 1024, height: 765 },
      { src: "/images/projects/sipchem-substation-3-hvac-2.webp", width: 1024, height: 765 },
      { src: "/images/projects/sipchem-substation-3-hvac-3.webp", width: 1024, height: 765 },
    ],
  },
  {
    title: "HVAC System for Saudi Kayan Amines Project",
    sector: "hvac",
    client: "Zamil Cool Care",
    owner: "Saudi Kayan",
    location: "Jubail",
    photos: [
      { src: "/images/projects/saudi-kayan-amines-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/saudi-kayan-amines-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/saudi-kayan-amines-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Barrod Plant in Hadeed Steel Plant",
    sector: "hvac",
    client: "Zamil Cool Care",
    owner: "Hadeed",
    location: "Jubail",
    photos: [
      { src: "/images/projects/hadeed-barrod-plant-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-barrod-plant-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/hadeed-barrod-plant-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System in Aramco (JERP) for Sinopec Package 1",
    sector: "hvac",
    client: "Zamil Cool Care",
    owner: "Aramco",
    location: "Jubail",
    photos: [
      { src: "/images/projects/jerp-sinopec-package-1-hvac-1.webp", width: 1024, height: 765 },
      { src: "/images/projects/jerp-sinopec-package-1-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/jerp-sinopec-package-1-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System in Aramco (JERP) for Substation 501",
    sector: "hvac",
    client: "Zamil Cool Care",
    owner: "Aramco",
    location: "Jubail",
    photos: [
      { src: "/images/projects/jerp-substation-501-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/jerp-substation-501-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/jerp-substation-501-hvac-3.webp", width: 1024, height: 765 },
    ],
  },
  {
    title: "HVAC System & Cladding Works for Aramco Upstream Project",
    sector: "hvac",
    client: "Drake & Skull",
    owner: "Aramco",
    location: "Dhahran",
    photos: [
      { src: "/images/projects/aramco-upstream-hvac-cladding-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/aramco-upstream-hvac-cladding-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/aramco-upstream-hvac-cladding-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System in Taif Substation",
    sector: "hvac",
    client: "Iscosa - Siemens",
    owner: "SEC",
    location: "Taif",
    photos: [
      { src: "/images/projects/taif-substation-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/taif-substation-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/taif-substation-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC System for Extension of I 32 kV at Tihama CPS",
    sector: "hvac",
    client: "Iscosa - Siemens",
    owner: "SEC",
    location: "Tihama",
    photos: [
      { src: "/images/projects/tihama-cps-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/tihama-cps-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/tihama-cps-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Various Buildings in Maaden",
    sector: "hvac",
    client: "Zamil Cool Care",
    owner: "Maaden",
    location: "Ras Az Zawr Port",
    photos: [
      { src: "/images/projects/maaden-buildings-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/maaden-buildings-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/maaden-buildings-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Various Packages for National Steel & Iron Co.",
    sector: "hvac",
    client: "Al Tuwairqi Group",
    owner: "National Steel & Iron Co.",
    location: "Dammam",
    photos: [
      { src: "/images/projects/national-steel-iron-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/national-steel-iron-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/national-steel-iron-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Transformer Oil Filtration Works",
    sector: "electrical",
    client: "Al Tuwairqi Group",
    owner: "National Steel & Iron Co.",
    location: "Dammam",
    photos: [
      { src: "/images/projects/national-steel-transformer-oil-filtration-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/national-steel-transformer-oil-filtration-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/national-steel-transformer-oil-filtration-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works in Metal Recycle Mill",
    sector: "hvac",
    client: "Al Tuwairqi Group",
    owner: "Recycle Plant",
    location: "Dammam",
    photos: [
      { src: "/images/projects/metal-recycle-mill-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/metal-recycle-mill-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/metal-recycle-mill-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Transformer Oil Filtration Works",
    sector: "electrical",
    client: "Al Tuwairqi Group",
    owner: "DRIC",
    location: "Dammam",
    photos: [
      { src: "/images/projects/dric-transformer-oil-filtration-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-transformer-oil-filtration-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-transformer-oil-filtration-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Al Tuwairqi Heavy Industries",
    sector: "hvac",
    client: "Al Tuwairqi Group",
    owner: "Al Tuwairqi Heavy Industries",
    location: "Dammam",
    photos: [
      { src: "/images/projects/tuwairqi-heavy-industries-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/tuwairqi-heavy-industries-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/tuwairqi-heavy-industries-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Al Tuwairqi Power Plant",
    sector: "hvac",
    client: "Al Tuwairqi Group",
    owner: "Al Tuwairqi Power Plant",
    location: "Dammam",
    photos: [
      { src: "/images/projects/tuwairqi-power-plant-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/tuwairqi-power-plant-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/tuwairqi-power-plant-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works in Direct Reduction Iron Co.",
    sector: "hvac",
    client: "Al Tuwairqi Group",
    owner: "DRIC",
    location: "Dammam",
    photos: [
      { src: "/images/projects/dric-hvac-works-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-hvac-works-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-hvac-works-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "Transformer Oil Filtration Works",
    sector: "electrical",
    client: "Al Tuwairqi Group",
    owner: "DRIC",
    location: "Dammam",
    photos: [
      { src: "/images/projects/dric-transformer-oil-filtration-2-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-transformer-oil-filtration-2-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/dric-transformer-oil-filtration-2-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Eram Steel Factory",
    sector: "hvac",
    client: "ESS",
    owner: "Eram Steel Factory",
    location: "Dammam",
    photos: [
      { src: "/images/projects/eram-steel-factory-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/eram-steel-factory-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/eram-steel-factory-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works in Al Suwaiket Co.",
    sector: "hvac",
    client: "Al Suwaiket Co.",
    location: "Dammam",
    photos: [
      { src: "/images/projects/al-suwaiket-office-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-suwaiket-office-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/al-suwaiket-office-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Tajdeer Scaffolding Factory",
    sector: "hvac",
    client: "Tajdeer",
    location: "Dammam",
    photos: [
      { src: "/images/projects/tajdeer-factory-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/tajdeer-factory-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/tajdeer-factory-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
  {
    title: "HVAC Works for Malabar Gold Showroom",
    sector: "hvac",
    client: "Malabar Gold",
    location: "Al Khobar",
    photos: [
      { src: "/images/projects/malabar-gold-showroom-hvac-1.webp", width: 1024, height: 768 },
      { src: "/images/projects/malabar-gold-showroom-hvac-2.webp", width: 1024, height: 768 },
      { src: "/images/projects/malabar-gold-showroom-hvac-3.webp", width: 1024, height: 768 },
    ],
  },
];
