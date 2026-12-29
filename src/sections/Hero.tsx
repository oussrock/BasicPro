import { ArrowRight, BadgeCheck, Clock, Moon, Phone, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import type { Translations } from "../constants/translations";
import { IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

const FACT_ICONS = [ShieldCheck, UserCheck, Clock, BadgeCheck];

export function Hero({ t, go }: Props) {
  // The sparkle hangs off the last word, so split it from the rest of the line
  const cut = t.ui.h1b.lastIndexOf(" ");
  const lastWord = { rest: t.ui.h1b.slice(0, cut + 1), last: t.ui.h1b.slice(cut + 1) };
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="pill" data-hero-fade>
            <span className="pill__dot" aria-hidden="true" />
            <span className="pill__long">{t.ui.pill}</span>
            <span className="pill__short">{t.ui.pillShort}</span>
          </p>
          <h1 className="hero__title">
            <span className="sr-only">{t.ui.h1}</span>
            <span aria-hidden="true">
              <span className="hero__mask">
                <span className="hero__line" data-hero-line>
                  {t.ui.h1a}{" "}
                  <span className="rotator" data-rotator>
                    {t.ui.h1Words.map((w) => (
                      <span key={w} className="rotator__word">
                        {w}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <span className="hero__mask">
                <span className="hero__line" data-hero-line>
                  {lastWord.rest}
                  <span className="hero__last">
                    {lastWord.last}
                    <Sparkles className="hero__spark" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </span>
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
