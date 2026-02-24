import { useState } from "react";
import { site } from "../../content/site";
import logo from "../../assets/logo.svg";
import "./Nav.css";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#system-design", label: "System Design" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <nav className="nav__inner" aria-label="Main navigation">
        <a href="#" className="nav__brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="" className="nav__logo" width="32" height="32" />
          <span>{site.name}</span>
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </button>
        <ul id="nav-menu" className={`nav__menu ${open ? "nav__menu--open" : ""}`}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="nav__link"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`${import.meta.env.BASE_URL}${site.resumeFileName}`}
              className="nav__link nav__link--cta"
              download
              onClick={() => setOpen(false)}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
