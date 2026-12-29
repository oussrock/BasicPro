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
import { NIGHT_IMG, SERVICE_IMG, STEP_IMG } from "../constants/images";

interface Props {
  t: Translations;
  go: (id: string) => void;
}

const icon = (list: LucideIcon[], i: number): LucideIcon => list[i] ?? Sparkles;

function Head({ ey, title, sub, center = false }: { ey: string; title: string; sub?: React.ReactNode; center?: boolean }) {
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
  // Official logos (from each business's website), all in white so they
  // sit evenly on the navy band. h = display height in px, tuned per logo
  // shape so wide wordmarks and square badges look the same size.
  const logos = [
    { src: "logo-lacage-white.svg", name: "La Cage Brasserie Sportive", h: 34 },
    { src: "logo-caffuccino-white.png", name: "Caffuccino", h: 50 },
    { src: "logo-eggsquis-white.svg", name: "Eggsquis", h: 30 },
    { src: "logo-pizzicato-white.png", name: "Pizzicato", h: 32 },
    { src: "logo-daniel-lapointe-white.png", name: "Brasserie Daniel Lapointe", h: 46 },
  ];
  return (
    <section className="clients" aria-label={t.clientsTitle}>
      <div className="container">
        <p className="clients__title">{t.clientsTitle}</p>
        <ul className="clients__logos">
          {logos.map((l) => (
            <li key={l.src} className="clients__logo">
              <img src={l.src} alt={l.name} title={l.name} style={{ height: l.h }} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const SERVICE_ICONS = [Building, UtensilsCrossed, Sparkles, House, SprayCan, Leaf];
const SECTOR_ICONS = [Building, UtensilsCrossed, Baby, Stethoscope, GraduationCap, ShoppingBag, Dumbbell, Warehouse];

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

        {/* Who we clean for: merged here from the old "Industries" section */}
        <div className="sectors-strip" data-reveal>
          <p className="sectors-strip__title">{t.ui.sectorsEy}</p>
          <ul className="sectors-strip__list">
            {t.sectors.map((s, i) => {
              const Icon = icon(SECTOR_ICONS, i);
              return (
                <li key={s}>
                  <Icon size={16} aria-hidden="true" />
                  {s}
                </li>
              );
            })}
          </ul>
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
      <div className="container">
        <Head ey={t.ui.nightEy} title={t.night.title} sub={t.night.desc} center />
        {/* Photo panels: the hovered one widens and shows its details */}
        <ul className="panels">
          {t.night.cards.map((c, i) => {
            const Icon = icon(NIGHT_ICONS, i);
            return (
              <li key={c.title} className="svc-card panel" tabIndex={0} data-reveal>
                <img className="svc-card__img" src={NIGHT_IMG[i]} alt="" loading="lazy" decoding="async" />
                <div className="svc-card__body">
                  <span className="svc-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{c.title}</h3>
                  <div className="svc-card__more">
                    <p>{c.desc}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <blockquote className="promise promise--center" data-reveal>
          {t.night.quote}
        </blockquote>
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
        <ol className="step-cards">
          {t.methodSteps.map((s, i) => {
            const Icon = icon(STEP_ICONS, i);
            return (
              <li key={s.title} className="svc-card step-card" tabIndex={0} data-reveal>
                <img className="svc-card__img" src={STEP_IMG[i]} alt="" loading="lazy" decoding="async" />
                <span className="step-card__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="svc-card__body">
                  <span className="svc-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{s.title.replace(/^\d+\.\s*/, "")}</h3>
                  <div className="svc-card__more">
                    <p>{s.desc}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}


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


export function Faq({ t }: { t: Translations }) {
  return (
    <section id="faq" className="section section--tint">
      <div className="container faq">
        <Head
          ey={t.ui.faqEy}
          title={t.faqTitle}
          sub={(() => {
            // Turn the phone number in the sentence into a tap-to-call link that never wraps
            const [before, after] = t.ui.faqSub.split("819-580-0313");
            return (
              <>
                {before}
                <a className="faq__phone" href="tel:+18195800313">
                  819-580-0313
                </a>
                {after}
              </>
            );
          })()}
        />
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
