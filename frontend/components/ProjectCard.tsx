import type { ReactNode } from "react";
import type { Project } from "../types";

// Renders `inline code` spans in resume project bullets.
function renderInlineCode(text: string): ReactNode[] {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? <code key={index}>{part}</code> : part,
  );
}

function TechChips({ project }: { project: Project }) {
  return (
    <ul className="chips" aria-label="Tech stack">
      {project.techStack.map((tech) => (
        <li className="chip" key={tech}>
          {tech}
        </li>
      ))}
      {project.status && (
        <li className="project-status">{project.status}</li>
      )}
    </ul>
  );
}

function FlagshipProject({ project }: { project: Project }) {
  return (
    <article
      className="project project--flagship"
      aria-labelledby="agent-fleet-title"
    >
      <div className="project-intro">
        <p className="project-meta">
          <span>{project.category}</span>
          <span>{project.date}</span>
        </p>
        <h3 id="agent-fleet-title">{project.title}</h3>
        {project.subtitle && (
          <p className="project-sub">{project.subtitle}</p>
        )}
        {project.description && (
          <p className="project-desc">{project.description}</p>
        )}
        <TechChips project={project} />
        {project.note && <p className="project-note">{project.note}</p>}
      </div>
      <div>
        <ul className="bullets">
          {project.bullets?.map((item) => (
            <li key={item}>{renderInlineCode(item)}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  if (project.flagship) {
    return <FlagshipProject project={project} />;
  }

  return (
    <article className="project">
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.date}</span>
      </div>
      <h3>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.title} <span className="arrow" aria-hidden="true">↗</span>
            <span className="visually-hidden">
              {" "}on {project.linkHost ?? "GitHub"} (opens in new tab)
            </span>
          </a>
        ) : (
          project.title
        )}
      </h3>
      {project.badge && <p className="project-badge">{project.badge}</p>}
      {project.description && (
        <p className="project-desc">{project.description}</p>
      )}
      {project.links && (
        <div className="project-links">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} <span className="arrow" aria-hidden="true">↗</span>
              <span className="visually-hidden">
                {" "}on {link.host} (opens in new tab)
              </span>
            </a>
          ))}
        </div>
      )}
      <TechChips project={project} />
    </article>
  );
}
