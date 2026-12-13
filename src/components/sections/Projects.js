import { useEffect, useRef, useState } from "react";
import { Arrow } from "../Navbar";

const projects = [
  {
    id: "atelier",
    title: "Atelier for Artists",
    description:
      "Artists can customize their portfolios and manage commission requests, client messages, pricing, and contracts in one place.",
    tech: ["React", "Node.js / Express", "PostgreSQL", "Railway"],
    imageAlt: "Atelier’s gallery homepage with a black and white typographic print",
    link: "https://www.atelierforartists.com/",
  },
  {
    id: "jetski",
    title: "Jetski Maintenance Tracker",
    description:
      "A full-stack app that helps personal watercraft owners organize maintenance schedules for their fleet.",
    tech: ["React", "C#", "PostgreSQL", "Railway"],
    imageAlt: "A fleet overview with a watercraft photo and maintenance status",
    link: "https://frontend-production-9c1d.up.railway.app",
  },
  {
    id: "daybook",
    live: true,
    title: "DayBook",
    description:
      "A time tracker for recording hours worked and turning timesheets into reports.",
    tech: ["Next.js", "React", "PostgreSQL", "Railway"],
    imageAlt: "DayBook’s timesheet with a timer, time entries, and weekly totals",
    link: "https://daybook-production-f10a.up.railway.app/",
  },
  {
    id: "jarvis",
    title: "Jarvis Personal Assistant",
    description:
      "An AI assistant that lets you switch between language models through the OpenRouter API.",
    tech: ["Next.js", "React", "PostgreSQL", "OpenRouter"],
    imageAlt: "The Jarvis dashboard with a daily briefing and activity chart",
    link: "https://jarvis-production-83c4.up.railway.app/",
  },
  {
    id: "command-center",
    title: "Agent Command Center",
    description:
      "I built this private dashboard to assign tasks to AI coding agents and track handoffs, tests and code reviews. The screenshot uses sample data.",
    tech: ["React", "TypeScript", "ASP.NET Core", "PostgreSQL", "SignalR"],
    imageAlt: "Agent Command Center showing sample team activity and pending decisions",
  },
];

function Expand() {
  return (
    <svg
      className="link-arrow"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
    </svg>
  );
}

function screenshot(project) {
  return process.env.PUBLIC_URL + "/" + project.id + "-preview.png";
}

function ProjectPreview({ project, onClose }) {
  const dialog = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog
      className="project-dialog"
      ref={dialog}
      aria-labelledby="preview-title"
      aria-describedby="preview-description"
      onClose={onClose}
    >
      <div className="project-dialog__header">
        <h3 id="preview-title">{project.title}</h3>
        <button type="button" aria-label="Close preview" onClick={() => dialog.current.close()}>
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m4 4 12 12M16 4 4 16" />
          </svg>
        </button>
      </div>
      <div className="project-dialog__details">
        <p id="preview-description">{project.description}</p>
        <button type="button" onClick={() => setZoomed(!zoomed)} aria-controls="preview-image">
          {zoomed ? "Zoom out" : "Zoom in"}
        </button>
      </div>
      <div
        id="preview-image"
        className="project-dialog__image"
        data-zoomed={zoomed}
        tabIndex={zoomed ? 0 : undefined}
        role="region"
        aria-label="Project screenshot"
      >
        <img src={screenshot(project)} alt={project.imageAlt} />
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const trigger = useRef(null);

  return (
    <section className="section-wrap work" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <h2 id="work-title">Selected work</h2>
      <div className="project-grid">
        {projects.map((project) => {
          const content = (
            <>
              <span className={"project__preview project__preview--" + project.id}>
                <img
                  src={screenshot(project)}
                  alt={project.imageAlt}
                  loading="eager"
                  decoding="sync"
                />
              </span>
              <span className="project__title">
                {project.title}
                {project.live ? <Arrow /> : <Expand />}
              </span>
            </>
          );

          return (
            <article className="project" key={project.id}>
              <h3 aria-label={project.title}>
                {project.live ? (
                  <a
                    className="project__link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.title}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    className="project__link"
                    type="button"
                    aria-label={"Preview " + project.title}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setSelected(project);
                    }}
                  >
                    {content}
                  </button>
                )}
              </h3>
              <p>{project.description}</p>
              <ul className="project__tech" aria-label="Technologies">
                {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
      {selected && (
        <ProjectPreview
          project={selected}
          onClose={() => {
            setSelected(null);
            trigger.current?.focus();
          }}
        />
      )}
    </section>
  );
}
