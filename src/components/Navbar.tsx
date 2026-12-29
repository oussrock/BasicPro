import { Menu, Phone, X } from "lucide-react";
import type { Translations } from "../constants/translations";
import { Logo } from "./Logo";

interface NavLink {
  id: string;
  l: string;
}

interface NavbarProps {
  lang: string;
  setLang: (lang: string) => void;
  menu: boolean;
  setMenu: (open: boolean | ((m: boolean) => boolean)) => void;
  activeSection: string;
  navLinks: NavLink[];
  go: (id: string) => void;
  t: Translations;
}

export function Navbar({ lang, setLang, menu, setMenu, activeSection, navLinks, go, t }: NavbarProps) {
  return (
    <header className={`nav ${menu ? "nav--open" : ""}`}>
      <div className="nav__bar container">
        <button className="brand" onClick={() => go("home")} aria-label="Basic.Pro-Net, accueil">
          <Logo />
          <span className="brand__text">
            <span className="brand__name">Basic.Pro-Net</span>
            <span className="brand__tag">{lang === "fr" ? "Entretien ménager" : "Commercial cleaning"}</span>
          </span>
        </button>

        <nav className="nav__links" aria-label="Navigation">
          {navLinks.map((l) => (
            <button
              key={l.id}
              className={`nav__link ${activeSection === l.id ? "is-active" : ""}`}
              aria-current={activeSection === l.id ? "true" : undefined}
              onClick={() => go(l.id)}
            >
              {l.l}
            </button>
          ))}
        </nav>

        <div className="nav__right">
          <a className="nav__phone" href="tel:+18195800313">
            <Phone size={16} aria-hidden="true" />
            <span>819-580-0313</span>
          </a>
          <div className="lang" role="group" aria-label="Langue / Language">
            {["fr", "en"].map((lc) => (
              <button key={lc} className={`lang__btn ${lang === lc ? "is-active" : ""}`} aria-pressed={lang === lc} onClick={() => setLang(lc)}>
                {lc.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="btn btn--primary btn--sm nav__cta" onClick={() => go("quote")}>
            {t.nav.quote}
          </button>
          <button className="burger" onClick={() => setMenu((m) => !m)} aria-label={t.ui.menu} aria-expanded={menu}>
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className="nav__drawer" hidden={!menu}>
        {navLinks.map((l) => (
          <button key={l.id} className={`drawer__link ${activeSection === l.id ? "is-active" : ""}`} onClick={() => go(l.id)}>
            {l.l}
          </button>
        ))}
        <a className="btn btn--ghost drawer__cta" href="tel:+18195800313">
          <Phone size={18} aria-hidden="true" /> 819-580-0313
        </a>
        <button className="btn btn--primary drawer__cta" onClick={() => go("quote")}>
          {t.nav.quote}
        </button>
      </div>
    </header>
  );
}
