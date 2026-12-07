"use client";

/* eslint-disable @next/next/no-img-element -- static WordPress uploads, matching the rest of the site */
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { projects, sectors, type Project, type Sector } from "@/content/projects";
import { Lines, delay } from "@/components/motion/lines";
import styles from "./project-explorer.module.css";

const PAGE = 9;
const sectorLabel = Object.fromEntries(sectors.map(({ id, label }) => [id, label])) as Record<Sector, string>;
const searchText = projects.map((p) => [p.title, p.client, p.owner, p.location, sectorLabel[p.sector]].join(" ").toLowerCase());

function Icon({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
const icons = {
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  photos: "M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  prev: "m15 18-6-6 6-6",
  next: "m9 18 6-6-6-6",
  close: "M6 6l12 12M18 6 6 18",
};

/** Filterable, searchable index of every project, with a photo viewer. */
export function ProjectExplorer() {
  const [sector, setSector] = useState<Sector | "all">("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const deferredQuery = useDeferredValue(query);

  const matches = useMemo(() => {
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return projects
      .map((project, index) => ({ project, index }))
      .filter(({ project, index }) => (sector === "all" || project.sector === sector) && words.every((w) => searchText[index].includes(w)));
  }, [sector, deferredQuery]);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: projects.length };
    for (const p of projects) result[p.sector] = (result[p.sector] ?? 0) + 1;
    return result;
  }, []);

  const visible = view === "grid" ? matches.slice(0, shown) : matches;
  const remaining = matches.length - visible.length;
  const choose = (next: Sector | "all") => { setSector(next); setShown(PAGE); };
  const reset = () => { setSector("all"); setQuery(""); setShown(PAGE); };

  return (
    <section className={styles.explorer} aria-labelledby="projects-title">
      <div data-reveal className={styles.head}>
        <h2 id="projects-title"><Lines>{[`${projects.length} projects across Saudi Arabia`]}</Lines></h2>
        <p data-r style={delay(250)}>Desalination plants, substations, gas facilities and industrial sites, for clients including Saudi Aramco, SEC, SWCC and Hadeed. Filter by sector or search for a client or city.</p>
      </div>

      <div data-reveal data-r style={delay(150)} className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter by sector">
          {[{ id: "all" as const, label: "All projects" }, ...sectors].map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={sector === id} onClick={() => choose(id)}>
              {label} <span>{counts[id]}</span>
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <Icon d={icons.search} />
          <span className="screen-reader-text">Search projects</span>
          <input type="search" value={query} placeholder="Search client, project or city" onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }} />
        </label>
        <div className={styles.views} role="group" aria-label="Layout">
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}><Icon d={icons.grid} size={16} /> Grid</button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}><Icon d={icons.list} size={16} /> List</button>
        </div>
      </div>

      {/* Cards play their entrance (card-in) once the results scroll into view. */}
      <div data-reveal>
        <p className={styles.status} aria-live="polite">
          {matches.length === 0 ? "No projects found" : `Showing ${visible.length} of ${matches.length} ${matches.length === 1 ? "project" : "projects"}`}
        </p>

        {matches.length === 0 ? (
          <div className={styles.empty}>
            <p>No projects match {query ? <>“{query}”</> : "this filter"}{sector !== "all" && query ? <> in {sectorLabel[sector]}</> : null}. Try a client name such as Aramco, or a city such as Jubail.</p>
            <button type="button" onClick={reset}>Show all projects</button>
          </div>
        ) : view === "grid" ? (
          <ul className={styles.grid} key={`${sector}-${deferredQuery}`}>
            {visible.map(({ project, index }, i) => (
              <li key={index} className={styles.card} style={{ animationDelay: `${(i % PAGE) * 40}ms` }}>
                <div className={styles.cover}>
                  <img src={project.photos[0].src} alt="" width={project.photos[0].width} height={project.photos[0].height} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
                  <span className={styles.photoCount}><Icon d={icons.photos} size={14} /> {project.photos.length}</span>
                </div>
                <p className={styles.sector}>{sectorLabel[project.sector]}</p>
                <h3><button type="button" onClick={() => setOpen(index)}>{project.title}</button></h3>
                <p className={styles.meta}>
                  <span><Icon d={icons.pin} size={15} />{project.location}</span>
                  {project.owner && <span>{project.owner}</span>}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <table className={styles.table}>
            <thead><tr><th scope="col">Project</th><th scope="col">Client</th><th scope="col">Owner</th><th scope="col">Location</th></tr></thead>
            <tbody>
              {visible.map(({ project, index }) => (
                <tr key={index}>
                  <th scope="row"><div className={styles.projectCell}>
                    <img src={project.photos[0].src} alt="" width="72" height="54" loading="lazy" decoding="async" />
                    <span><button type="button" onClick={() => setOpen(index)}>{project.title}</button><small>{sectorLabel[project.sector]}</small></span>
                  </div></th>
                  <td data-label="Client">{project.client ?? "–"}</td>
                  <td data-label="Owner">{project.owner ?? "–"}</td>
                  <td data-label="Location">{project.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {remaining > 0 && (
          <div className={styles.more}>
            <button type="button" onClick={() => setShown((n) => n + PAGE)}>Show {Math.min(PAGE, remaining)} more projects</button>
            <span>{remaining} more to see, or switch to the list to scan them all.</span>
          </div>
        )}
      </div>

      <ProjectViewer
        list={matches.map((m) => m.index)}
        open={open}
        onChange={setOpen}
      />
    </section>
  );
}

/** Modal with the project's photos and details. Arrow keys switch photos. */
function ProjectViewer({ list, open, onChange }: { list: number[]; open: number | null; onChange: (index: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState(0);
  const project: Project | null = open === null ? null : projects[open];
  const position = open === null ? -1 : list.indexOf(open);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open !== null && !element.open) element.showModal();
    if (open === null && element.open) element.close();
  }, [open]);

  const go = (step: number) => {
    if (position < 0 || list.length < 2) return;
    onChange(list[(position + step + list.length) % list.length]);
    setPhoto(0);
  };
  const flip = (step: number) => project && setPhoto((p) => (p + step + project.photos.length) % project.photos.length);

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-labelledby="viewer-title"
      onClose={() => { onChange(null); setPhoto(0); }}
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "INPUT") return;
        if (e.key === "ArrowLeft") flip(-1);
        if (e.key === "ArrowRight") flip(1);
      }}
    >
      {project && (
        <div className={styles.viewerBody}>
          <div className={styles.stage}>
            <img key={project.photos[photo].src} src={project.photos[photo].src} alt={`${project.title}, photo ${photo + 1} of ${project.photos.length}`} width={project.photos[photo].width} height={project.photos[photo].height} />
            {project.photos.length > 1 && <>
              <button type="button" className={styles.prev} aria-label="Previous photo" onClick={() => flip(-1)}><Icon d={icons.prev} size={22} /></button>
              <button type="button" className={styles.next} aria-label="Next photo" onClick={() => flip(1)}><Icon d={icons.next} size={22} /></button>
            </>}
            <ol className={styles.thumbs} aria-label="Photos">
              {project.photos.map((p, i) => (
                <li key={p.src}><button type="button" aria-label={`Photo ${i + 1}`} aria-current={i === photo} onClick={() => setPhoto(i)}><img src={p.src} alt="" width="64" height="48" /></button></li>
              ))}
            </ol>
          </div>
          <div className={styles.details}>
            <button type="button" className={styles.close} aria-label="Close" onClick={() => dialog.current?.close()} autoFocus><Icon d={icons.close} size={20} /></button>
            <p className={styles.sector}>{sectorLabel[project.sector]}</p>
            <h2 id="viewer-title">{project.title}</h2>
            <dl>
              {project.client && <div><dt>Client</dt><dd>{project.client}</dd></div>}
              {project.owner && <div><dt>Owner</dt><dd>{project.owner}</dd></div>}
              <div><dt>Location</dt><dd>{project.location}</dd></div>
            </dl>
            {list.length > 1 && (
              <nav className={styles.stepper} aria-label="Other projects">
                <button type="button" onClick={() => go(-1)}><Icon d={icons.prev} size={16} /> Previous project</button>
                <span>{position + 1} / {list.length}</span>
                <button type="button" onClick={() => go(1)}>Next project <Icon d={icons.next} size={16} /></button>
              </nav>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
