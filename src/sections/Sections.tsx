import type { Translations } from "../constants/translations";
import { MAIL } from "../constants/translations";
import { IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

export function Marquee({ t }: { t: Translations }) {
  const words = [...t.ui.marquee, ...t.ui.marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" data-marquee>
        {[0, 1].map((k) => (
          <span key={k} className="marquee__group">
            {words.map((w, i) => (
              <span key={i} className={`marquee__word ${i % 2 ? "is-outline" : ""}`}>
                {w} <i>✦</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Clients({ t }: { t: Translations }) {
  const logos = [
    ["logo-lacage.jpg", "La Cage Brasserie Sportive"],
    ["logo-caffuccino.jpg", "Caffuccino Sherbrooke"],
    ["logo-eggsquis.jpg", "Eggsquis Sherbrooke"],
  ];
  return (
    <section className="clients">
      <div className="container">
        <p className="eyebrow eyebrow--center" data-reveal>
          {t.clientsTitle}
        </p>
        <div className="clients__row">
          {logos.map(([src, name]) => (
            <div key={src} className="clients__logo" data-reveal>
              <img src={src} alt={name} title={name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sectors({ t }: { t: Translations }) {
  return (
    <section className="section">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow" data-reveal>
            {t.ui.sectorsEy}
          </p>
          <h2 className="h2" data-split>
            {t.sectorsTitle}
          </h2>
        </header>
        <ul className="sectors">
          {t.sectors.map((s, i) => (
            <li key={s} className="sectors__item" data-reveal>
              <span className="sectors__num">{String(i + 1).padStart(2, "0")}</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Method({ t }: { t: Translations }) {
  return (
    <section id="method" className="section">
      <div className="container">
        <header className="section__head section__head--center">
          <p className="eyebrow eyebrow--center" data-reveal>
            {t.ui.methodEy}
          </p>
          <h2 className="h2" data-split>
            {t.methodTitle}
          </h2>
        </header>
        <ol className="steps">
          {t.methodSteps.map((s, i) => (
            <li key={s.title} className="glass step" data-reveal>
              <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title.replace(/^\d+\.\s*/, "")}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Night({ t, go }: Props) {
  return (
    <section id="night" className="section night">
      <div className="container night__grid">
        <div className="night__media" data-speed="0.08">
          <GLImage src={IMG.night} alt={t.night.title} className="night__img" radius={28} />
        </div>
        <div>
          <p className="eyebrow" data-reveal>
            🌙 {t.night.ey}
          </p>
          <h2 className="h2" data-split>
            {t.night.title} <em>{t.night.hi}</em>
          </h2>
          <p className="lead" data-reveal>
            {t.night.desc}
          </p>
          <div className="night__cards">
            {t.night.cards.map((c) => (
              <article key={c.title} className="glass card" data-reveal>
                <span className="card__icon" aria-hidden="true">
                  {c.icon}
                </span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="container">
        <blockquote className="quote-band" data-reveal>
          <p>{t.night.quote}</p>
          <button className="btn btn--gold" data-magnetic onClick={() => go("quote")}>
            {t.night.cta} <span aria-hidden="true">→</span>
          </button>
        </blockquote>
      </div>
    </section>
  );
}

export function Services({ t }: { t: Translations }) {
  return (
    <section id="services" className="services" data-hscroll>
      <div className="services__track" data-hscroll-track>
        <header className="services__intro">
          <p className="eyebrow">{t.nav.services}</p>
          <h2 className="h2" data-split>
            {t.svc.title}
          </h2>
          <p className="lead">{t.svc.sub}</p>
          <span className="services__arrow" aria-hidden="true">
            →
          </span>
        </header>
        {t.svc.items.map((s, i) => (
          <article key={s.title} className="glass svc">
            <div className="svc__top">
              <span className="svc__icon" aria-hidden="true">
                {s.icon}
              </span>
              <span className="svc__num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Translations }) {
  return (
    <section id="faq" className="section">
      <div className="container container--narrow">
        <header className="section__head section__head--center">
          <p className="eyebrow eyebrow--center" data-reveal>
            {t.ui.faqEy}
          </p>
          <h2 className="h2" data-split>
            {t.faqTitle}
          </h2>
        </header>
        <div className="faq">
          {t.faq.map((f) => (
            <details key={f.q} className="glass faq__item" data-reveal>
              <summary>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why({ t }: { t: Translations }) {
  return (
    <section id="why" className="section why">
      <div className="container">
        <header className="section__head section__head--center">
          <p className="eyebrow eyebrow--center" data-reveal>
            {t.ui.whyEy}
          </p>
          <h2 className="h2" data-split>
            {t.why.title}
          </h2>
          <p className="lead lead--center" data-reveal>
            {t.why.sub}
          </p>
        </header>

        <div className="why__banner">
          <GLImage src={IMG.why} alt={t.why.title} className="why__img" radius={32} />
          <div className="why__stats">
            {t.why.stats.map((s) => (
              <div key={s.l} className="stat">
                <span className="stat__n" data-count={s.n}>
                  {s.n}
                </span>
                <span className="stat__l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        <ul className="checks">
          {t.why.pts.map((p) => (
            <li key={p} className="checks__item" data-reveal>
              <span aria-hidden="true">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact({ t, go }: Props) {
  const items = [
    { icon: "📞", label: t.contact.phone, val: "819-580-0313", href: "tel:+18195800313" },
    { icon: "📧", label: t.contact.email, val: MAIL, href: `mailto:${MAIL}` },
    { icon: "📍", label: t.contact.zones, val: t.contact.zonesV },
    { icon: "🌙", label: t.contact.hours, val: t.contact.hoursV, sub: t.contact.hoursN },
  ];
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <header className="section__head section__head--center">
          <p className="eyebrow eyebrow--center" data-reveal>
            {t.contact.sub}
          </p>
          <h2 className="h2 h2--xl" data-split>
            {t.contact.title}
          </h2>
        </header>
        <div className="contact__grid">
          {items.map((c) => (
            <div key={c.label} className="glass contact__card" data-reveal>
              <span className="contact__icon" aria-hidden="true">
                {c.icon}
              </span>
              <span className="contact__label">{c.label}</span>
              {c.href ? (
                <a className="contact__val" href={c.href}>
                  {c.val}
                </a>
              ) : (
                <span className="contact__val">{c.val}</span>
              )}
              {c.sub && <span className="contact__sub">{c.sub}</span>}
            </div>
          ))}
        </div>
        <div className="contact__media">
          <GLImage src={IMG.contact} alt={t.contact.title} className="contact__img" radius={32} />
          <button className="btn btn--gold contact__cta" data-magnetic onClick={() => go("quote")}>
            {t.nav.quote} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
