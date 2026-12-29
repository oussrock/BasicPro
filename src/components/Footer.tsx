import { Mail, Phone } from "lucide-react";
import type { Translations } from "../constants/translations";
import { Logo } from "./Logo";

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
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <Logo size={40} />
              <span>Basic.Pro-Net</span>
            </div>
            <p>{t.footer.tag}</p>
            <a href="tel:+18195800313">
              <Phone size={16} aria-hidden="true" /> 819-580-0313
            </a>
            <a href={`mailto:${MAIL}`}>
              <Mail size={16} aria-hidden="true" /> {MAIL}
            </a>
          </div>
          {cols.map(([title, zones]) => (
            <div key={title}>
              <h4 className="footer__title">{title}</h4>
              <ul className="footer__list">
                {zones.map((z) => (
                  <li key={z}>{z}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="footer__seo">
          <strong>{t.ui.seoTitle}</strong> {t.ui.seo}
        </p>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Basic.Pro-Net · basicpro.net. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
