import type { Experience } from "../types";

export function ExperienceCard({
  experience: exp,
}: {
  experience: Experience;
}) {
  return (
    <article className="role">
      <div className="role-meta">
        <p className="role-dates">
          {exp.dates}
          {exp.current && (
            <>
              {" "}
              <span className="now-pill">Now</span>
            </>
          )}
        </p>
        <p className="role-company">{exp.company}</p>
        <p className="role-location">{exp.location}</p>
      </div>
      <div className="role-body">
        <h3>{exp.title}</h3>
        {exp.lead && <p className="role-lead">{exp.lead}</p>}
        <ul className="chips" aria-label="Main tools">
          {exp.stack.map((tool) => (
            <li className="chip" key={tool}>
              {tool}
            </li>
          ))}
        </ul>
        <ul className="bullets">
          {exp.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
