import { experience } from "../../content/experience";
import "./Experience.css";

export function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-heading">
      <div className="experience__inner">
        <h2 id="experience-heading">Experience</h2>
        <ol className="experience__list">
          {experience.map((job) => (
            <li key={job.company} className="experience__item">
              <div className="experience__header">
                <h3 className="experience__role">{job.role}</h3>
                <span className="experience__company">{job.company}</span>
                <span className="experience__period">{job.period}</span>
              </div>
              <ul className="experience__bullets">
                {job.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
