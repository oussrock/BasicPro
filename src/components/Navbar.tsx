import type { Translations } from "../constants/translations";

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
      <div className="nav__bar">
        <button className="brand" onClick={() => go("home")} aria-label="Basic.Pro-Net">
          <span className="brand__mark">B</span>
          <span className="brand__text">
            <span className="brand__name">BASIC.PRO-NET</span>
            <span className="brand__tag">Entretien Ménager</span>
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
          <div className="lang" role="group" aria-label="Langue / Language">
            {["fr", "en"].map((lc) => (
              <button key={lc} className={`lang__btn ${lang === lc ? "is-active" : ""}`} aria-pressed={lang === lc} onClick={() => setLang(lc)}>
                {lc}
              </button>
            ))}
          </div>
          <button className="btn btn--gold btn--sm nav__cta" onClick={() => go("quote")}>
            {t.nav.quote}
          </button>
          <button className="burger" onClick={() => setMenu((m) => !m)} aria-label={t.ui.menu} aria-expanded={menu}>
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="nav__drawer" hidden={!menu}>
        {navLinks.map((l) => (
          <button key={l.id} className={`drawer__link ${activeSection === l.id ? "is-active" : ""}`} onClick={() => go(l.id)}>
            {l.l}
          </button>
        ))}
        <button className="btn btn--gold drawer__cta" onClick={() => go("quote")}>
          {t.nav.quote}
        </button>
      </div>
    </header>
  );
}
