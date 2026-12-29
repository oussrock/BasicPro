import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Building,
  CalendarClock,
  Check,
  Dumbbell,
  GraduationCap,
  House,
  KeyRound,
  Leaf,
  Moon,
  Plus,
  ScanSearch,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Stethoscope,
  UtensilsCrossed,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Translations } from "../constants/translations";
import { IMG, SERVICE_IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

const icon = (list: LucideIcon[], i: number): LucideIcon => list[i] ?? Sparkles;

function Head({ ey, title, sub, center = false }: { ey: string; title: string; sub?: string; center?: boolean }) {
  return (
    <header className={`head ${center ? "head--center" : ""}`}>
      <p className="eyebrow" data-reveal>
        {ey}
      </p>
      <h2 className="h2" data-split>
        {title}
      </h2>
      {sub && (
        <p className="lead" data-reveal>
          {sub}
        </p>
      )}
    </header>
  );
}

export function Clients({ t }: { t: Translations }) {
  const logos = [
    ["logo-lacage.jpg", "La Cage Brasserie Sportive"],
    ["logo-caffuccino.jpg", "Caffuccino Sherbrooke"],
    ["logo-eggsquis.jpg", "Eggsquis Sherbrooke"],
    ["logo-pizzicato.png", "Pizzicato Sherbrooke", "clients__wordmark"],
    ["logo-daniel-lapointe.png", "Brasserie Daniel Lapointe Sherbrooke"],
  ];
  return (
    <section className="clients" aria-label={t.clientsTitle}>
      <div className="container clients__row">
        <p className="clients__title">{t.clientsTitle}</p>
        <div className="clients__logos">
          {logos.map(([src, name, cls]) => (
            <img key={src} src={src} alt={name} title={name} className={cls} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICE_ICONS = [Building, UtensilsCrossed, Sparkles, House, SprayCan, Leaf];

export function Services({ t, go }: Props) {
  return (
    <section id="services" className="section">
      <div className="container">
        <Head ey={t.ui.servicesEy} title={t.svc.title} sub={t.svc.sub} />
        <div className="services">
          {t.svc.items.map((s, i) => {
            const Icon = icon(SERVICE_ICONS, i);
            return (
              <article key={s.title} className="svc-card" tabIndex={0} data-reveal>
                <img className="svc-card__img" src={SERVICE_IMG[i]} alt="" loading="lazy" decoding="async" />
                <div className="svc-card__body">
                  <span className="svc-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{s.title}</h3>
                  <div className="svc-card__more">
                    <p>{s.desc}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="section__cta" data-reveal>
          <button className="btn btn--primary" onClick={() => go("quote")}>
            {t.hero.cta} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

const NIGHT_ICONS = [Moon, UtensilsCrossed, Building, KeyRound];

export function Night({ t }: { t: Translations }) {
  return (
    <section id="night" className="section">
      <div className="container night">
        <div className="night__media" data-speed="0.05">
          <GLImage src={IMG.office} alt={t.night.hi} className="night__img" radius={24} />
        </div>
        <div className="night__copy">
          <Head ey={t.ui.nightEy} title={t.night.title} sub={t.night.desc} />
          <ul className="night__list">
            {t.night.cards.map((c, i) => {
              const Icon = icon(NIGHT_ICONS, i);
              return (
                <li key={c.title} data-reveal>
                  <span className="night__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span>
                    <strong>{c.title}</strong>
                    <span>{c.desc}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <blockquote className="promise" data-reveal>
            {t.night.quote}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

const STEP_ICONS = [ScanSearch, CalendarClock, Sparkles, BadgeCheck];

export function Method({ t }: { t: Translations }) {
  return (
    <section id="method" className="section">
      <div className="container">
        <Head ey={t.ui.methodEy} title={t.methodTitle} center />
        <ol className="steps">
          {t.methodSteps.map((s, i) => {
            const Icon = icon(STEP_ICONS, i);
            return (
              <li key={s.title} className="step" data-reveal>
                <span className="step__top">
                  <span className="step__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3>{s.title.replace(/^\d+\.\s*/, "")}</h3>
                <p>{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const SECTOR_ICONS = [Building, UtensilsCrossed, Baby, Stethoscope, GraduationCap, ShoppingBag, Dumbbell, Warehouse];

export function Why({ t }: { t: Translations }) {
  return (
    <section id="why" className="section section--navy">
      <div className="container">
        <Head ey={t.ui.whyEy} title={t.why.title} center />
        <div className="stats">
          {t.why.stats.map((s) => (
            <div key={s.l} className="stat" data-reveal>
              <span className="stat__n" data-count={s.n}>
                {s.n}
              </span>
              <span className="stat__l">{s.l}</span>
            </div>
          ))}
        </div>
        <ul className="checks">
          {t.why.pts.map((p) => (
            <li key={p} data-reveal>
              <Check size={18} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Sectors({ t }: { t: Translations }) {
  return (
    <section id="sectors" className="section">
      <div className="container">
        <Head ey={t.ui.sectorsEy} title={t.sectorsTitle} center />
        <ul className="sectors">
          {t.sectors.map((s, i) => {
            const Icon = icon(SECTOR_ICONS, i);
            return (
              <li key={s} data-reveal>
                <Icon size={20} aria-hidden="true" />
                {s}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Translations }) {
  return (
    <section id="faq" className="section section--tint">
      <div className="container faq">
        <Head ey={t.ui.faqEy} title={t.faqTitle} />
        <div className="faq__list">
          {t.faq.map((f) => (
            <details key={f.q} className="faq__item" data-reveal>
              <summary>
                <span>{f.q}</span>
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
