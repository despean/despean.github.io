import { aboutCopy } from "../../content/site";
import "./About.css";

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about__inner">
        <h2 id="about-heading">About</h2>
        <p className="about__text">{aboutCopy}</p>
      </div>
    </section>
  );
}
