import { site } from "../../content/site";
import "./Contact.css";

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact__inner">
        <h2 id="contact-heading">Contact</h2>
        <p className="contact__intro">Get in touch — email, LinkedIn, or phone.</p>
        <ul className="contact__links">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.linkedIn} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
