import { useState } from "react";
import { useLanguage } from "../LanguageContext";
import "./Navbar.css";

export default function Navbar() {
  const { content, lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const nav = content.nav;

  const links = [
    { href: "#hakkinda", label: nav.about },
    { href: "#mekan", label: nav.space },
    { href: "#yaklasan", label: nav.upcoming },
    { href: "#etkinlikler", label: nav.events },
    { href: "#iletisim", label: nav.contact },
  ];

  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        PASAJ ZIVO
      </a>
      <button
        className={`navbar-hamburger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`navbar-links ${open ? "open" : ""}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <button className="lang-toggle" onClick={toggleLang}>
            {lang === "tr" ? "EN" : "TR"}
          </button>
        </li>
      </ul>
    </nav>
  );
}
