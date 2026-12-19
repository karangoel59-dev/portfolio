import { useEffect, useState } from "react";
import { portfolioData as data } from "./data";
import { Section } from "./components/Section";
import { ExperienceCard } from "./components/ExperienceCard";
import { ProjectCard } from "./components/ProjectCard";
import { ThemeToggle } from "./components/ThemeToggle";
import "./site.css";

const nav = [
  ["work", "Work"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
] as const;

const navIds = nav.map(([id]) => id);

export default function App() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}Karan_Goel_Resume.pdf`;

  // Keep aria-current in sync with the section in view; CSS scroll-target-group
  // provides the native fallback styling.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    for (const id of navIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Subtle header state once the page moves (desktop sticky layout only).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header
        className="site-header"
        id="site-header"
        data-scrolled={scrolled ? "true" : "false"}
      >
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label={`${data.name} — home`}>
            kg<span>.</span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <a className="button button--small" href={`mailto:${data.contact.email}`}>
              Email
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" aria-hidden="true"></span>
                {data.title} · {data.contact.location}
              </p>
              <h1 id="hero-title">
                Karan <span>Goel.</span>
              </h1>
              <p className="hero-lead">{data.heroLead}</p>
              <p className="hero-summary">{data.summary}</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#work">
                  View work <span aria-hidden="true">↓</span>
                </a>
                <a className="button" href={resumeUrl} download>
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="hero-note">{data.heroNote}</p>
            </div>

            <aside className="glance" aria-label="At a glance">
              <p className="eyebrow">At a glance</p>
              <dl className="glance-list">
                <div className="glance-row">
                  <dt>Now</dt>
                  <dd>
                    <strong>{data.glance.nowTitle}</strong>
                    <span>{data.glance.nowDetail}</span>
                  </dd>
                </div>
                <div className="glance-row">
                  <dt>Focus</dt>
                  <dd>{data.glance.focus}</dd>
                </div>
                <div className="glance-row">
                  <dt>Based</dt>
                  <dd>
                    {data.contact.location} <span>{data.glance.relocation}</span>
                  </dd>
                </div>
                <div className="glance-row">
                  <dt>Stack</dt>
                  <dd>{data.glance.stack}</dd>
                </div>
              </dl>
              <div className="glance-links">
                <a
                  href={data.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
                <a href={`mailto:${data.contact.email}`}>Email</a>
              </div>
            </aside>
          </div>
        </section>

        <Section
          id="work"
          number="01"
          title="Work"
          description="Production AI today, with infrastructure experience behind it."
        >
          <div className="role-list">
            {data.experience.map((exp) => (
              <ExperienceCard
                key={`${exp.company}-${exp.dates}`}
                experience={exp}
              />
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          number="02"
          title="Selected projects"
          description="Agentic systems, developer tools, applied ML and earlier work."
        >
          <div className="project-grid">
            {data.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          <a
            className="text-link projects-more"
            href={data.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore more on GitHub{" "}
            <span className="arrow" aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
        </Section>

        <Section
          id="skills"
          number="03"
          title="Core competencies"
          description="The tools and practices I use across agents, retrieval, backend systems and infrastructure."
        >
          <div className="skills-grid">
            {data.skills.map((group) => (
              <section
                className="skill-group"
                key={group.id}
                aria-labelledby={group.id}
              >
                <h3 id={group.id}>{group.title}</h3>
                <ul className="chips">
                  {group.skills.map((skill) => (
                    <li className="chip" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>

        <Section
          id="education"
          number="04"
          title="Education"
          description="Computer science foundations, with a focus on building."
        >
          <div className="education-grid">
            {data.education.map((edu) => (
              <article className="education-card" key={edu.degree}>
                <p className="eyebrow">{edu.dates}</p>
                <h3>{edu.degree}</h3>
                <p className="school">{edu.institution}</p>
                <p className="edu-detail">{edu.detail}</p>
              </article>
            ))}
          </div>
          <div className="languages">
            <h3>Languages</h3>
            <p>{data.languages}</p>
          </div>
        </Section>

        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="wrap">
            <div className="contact-card">
              <p className="eyebrow">{data.contactSection.eyebrow}</p>
              <h2 id="contact-title">{data.contactSection.title}</h2>
              <p>{data.contactSection.body}</p>
              <a
                className="contact-email"
                href={`mailto:${data.contact.email}`}
              >
                {data.contact.email}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <div className="contact-links">
                <a
                  href={data.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
                <a href={resumeUrl} download>
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© 2026 {data.name} · {data.title} · {data.contact.location}</span>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
