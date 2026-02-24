import { systemDesignHighlights } from "../../content/systemDesign";
import "./SystemDesign.css";

export function SystemDesign() {
  return (
    <section id="system-design" className="system-design" aria-labelledby="system-design-heading">
      <div className="system-design__inner">
        <h2 id="system-design-heading">System Design</h2>
        <p className="system-design__intro">
          Architecture and design work: multi-tenant systems, API design, and serverless/event-driven solutions.
        </p>
        <ul className="system-design__list">
          {systemDesignHighlights.map((item) => (
            <li key={item.title} className="system-design__item">
              <h3 className="system-design__title">{item.title}</h3>
              <p className="system-design__description">{item.description}</p>
              <ul className="system-design__concepts">
                {item.concepts.map((c) => (
                  <li key={c} className="system-design__concept">
                    {c}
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
