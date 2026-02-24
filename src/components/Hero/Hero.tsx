import { site } from "../../content/site";
import "./Hero.css";

export function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}${site.resumeFileName}`;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <h1 id="hero-heading" className="hero__name">
          {site.name}
        </h1>
        <p className="hero__title">
          {site.title} <span className="hero__tagline">— {site.tagline}</span>
        </p>
        <p className="hero__sub">
          Building production-grade web applications with React, TypeScript, Django & Python.
        </p>
        <div className="hero__ctas">
          <a href={resumeUrl} className="hero__btn hero__btn--primary" download>
            Download Resume
          </a>
          <a href="#contact" className="hero__btn hero__btn--secondary">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
