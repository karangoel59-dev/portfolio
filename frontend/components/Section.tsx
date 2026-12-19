import type { ReactNode } from "react";

export function Section({
  id,
  number,
  title,
  description,
  children,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      className="section"
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <div className="wrap">
        <header className="section-head">
          <span className="section-number" aria-hidden="true">
            {number}
          </span>
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{description}</p>
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
