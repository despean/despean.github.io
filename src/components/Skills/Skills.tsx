import { skills } from "../../content/skills";
import "./Skills.css";

export function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="skills__inner">
        <h2 id="skills-heading">Skills</h2>
        <div className="skills__grid">
          {skills.map((group) => (
            <div key={group.title} className="skills__group">
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__tags">
                {group.items.map((item) => (
                  <li key={item} className="skills__tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
