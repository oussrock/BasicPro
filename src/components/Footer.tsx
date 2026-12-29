import type { Translations } from "../constants/translations";

interface FooterProps {
  t: Translations;
  MAIL: string;
}

export function Footer({ t, MAIL }: FooterProps) {
  const cols: [string, string[]][] = [
    ["Sherbrooke", t.footer.zones.sherbrooke],
    ["Magog", t.footer.zones.magog],
    ["Estrie", t.footer.zones.others],
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__big" data-reveal>
          <span className="footer__word">BASIC.PRO-NET</span>
        </div>

        <div className="footer__grid">
          {cols.map(([title, zones]) => (
            <div key={title} data-reveal>
              <h4 className="footer__title">{title}</h4>
              <ul className="footer__list">
                {zones.map((z) => (
                  <li key={z}>{z}</li>
                ))}
              </ul>
            </div>
          ))}
          <div data-reveal>
            <h4 className="footer__title">Contact</h4>
            <ul className="footer__list">
              <li>
                <a href="tel:+18195800313">819-580-0313</a>
              </li>
              <li>
                <a href={`mailto:${MAIL}`}>{MAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__seo">
          <p>
            <strong>{t.ui.seoTitle}</strong> {t.ui.seo}
          </p>
        </div>

        <div className="footer__bottom">
          <p>{t.footer.tag}</p>
          <p>
            basicpro.net · © {new Date().getFullYear()} Basic.Pro-Net. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
