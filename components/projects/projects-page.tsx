import { ProjectCta } from "@/components/site/project-cta";
import styles from "@/components/site/interior.module.css";
import { Banner } from "./sections/banner";
import { ProjectExplorer } from "./project-explorer";

/** /portfolio-2: every project, filterable by sector and searchable. */
export function ProjectsPage() {
  return (
    <main id="content" tabIndex={-1} className={styles.page}>
      <Banner />
      <ProjectExplorer />
      <ProjectCta />
    </main>
  );
}
