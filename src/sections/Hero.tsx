import type { Translations } from "../constants/translations";
import { IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

export function Hero({ t, go }: Props) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow" data-hero-fade>
            <span className="eyebrow__dot" /> {t.hero.badge}
          </p>
          <h1 className="hero__title" data-hero-title>
            {t.hero.title} <em>{t.hero.hi}</em>
          </h1>
          <p className="hero__sub" data-hero-fade>
            {t.hero.sub}
          </p>
          <div className="hero__actions" data-hero-fade>
            <button className="btn btn--gold" data-magnetic onClick={() => go("quote")}>
              {t.hero.cta} <span aria-hidden="true">→</span>
            </button>
            <button className="btn btn--ghost" data-magnetic onClick={() => go("services")}>
              {t.hero.cta2}
            </button>
          </div>
          <ul className="chips" data-hero-fade>
            {[t.hero.t1, t.hero.t2, t.hero.t3].map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media" data-hero-media>
          <GLImage src={IMG.hero} alt={t.hero.hi} className="hero__img" radius={28} eager />
          <div className="float-card" data-hero-card>
            <span className="float-card__icon" aria-hidden="true">
              🌙
            </span>
            <span>
              <strong>{t.ui.heroCard}</strong>
              <small>{t.ui.heroCardSub}</small>
            </span>
          </div>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span>{t.ui.scroll}</span>
        <i />
      </div>
    </section>
  );
}
