import Heading from "./Heading.jsx";
import { experience } from "../data.js";

export default function Experience() {
  return (
    <section className="page page-wide">
      <Heading small="below is a timeline of my current" title="experience" />

      <ol className="timeline">
        {experience.map((e) => (
          <li className="timeline-item" key={e.role + e.dates}>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="card">
              <h2 className="card-title">{e.role}</h2>
              {e.company && <p className="card-company">{e.company}</p>}
              <p className="card-dates">{e.dates}</p>
              {e.summary && <p className="card-text">{e.summary}</p>}
              <ul className="pills">
                {e.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
