import { projects } from "../../content/projects";
import "./Projects.css";

export function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="projects__inner">
        <h2 id="projects-heading">Selected Projects</h2>
        <ul className="projects__list">
          {projects.map((project) => (
            <li key={project.title} className="projects__item">
              <h3 className="projects__title">{project.title}</h3>
              <p className="projects__description">{project.description}</p>
              <ul className="projects__tech">
                {project.tech.map((t) => (
                  <li key={t} className="projects__tech-tag">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
