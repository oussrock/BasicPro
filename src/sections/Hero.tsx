import { ArrowRight, BadgeCheck, Clock, Moon, Phone, ShieldCheck, UserCheck } from "lucide-react";
import type { Translations } from "../constants/translations";
import { IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

const FACT_ICONS = [ShieldCheck, UserCheck, Clock, BadgeCheck];

export function Hero({ t, go }: Props) {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="pill" data-hero-fade>
            <span className="pill__dot" aria-hidden="true" />
            {t.ui.pill}
          </p>
          <h1 className="hero__title" data-hero-title>
            {t.ui.h1}
          </h1>
          <p className="hero__sub" data-hero-fade>
            {t.ui.heroSub}
          </p>
          <div className="hero__actions" data-hero-fade>
            <button className="btn btn--primary btn--lg" onClick={() => go("quote")}>
              {t.hero.cta} <ArrowRight size={18} aria-hidden="true" />
            </button>
            <a className="btn btn--ghost btn--lg" href="tel:+18195800313">
              <Phone size={18} aria-hidden="true" /> {t.ui.call} 819-580-0313
            </a>
          </div>
          <ul className="facts" data-hero-fade>
            {t.ui.facts.map((f, i) => {
              const Icon = FACT_ICONS[i] ?? BadgeCheck;
              return (
                <li key={f} className="facts__item">
                  <Icon size={18} aria-hidden="true" />
                  {f}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero__media" data-hero-media>
          <GLImage src={IMG.hero} alt={t.ui.h1} className="hero__img" radius={24} eager />
          <div className="float-card" data-hero-card>
            <span className="float-card__icon" aria-hidden="true">
              <Moon size={20} />
            </span>
            <span>
              <strong>{t.ui.heroCard}</strong>
              <small>{t.ui.heroCardSub}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
