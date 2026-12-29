import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import type { Translations } from "../constants/translations";
import { MAIL } from "../constants/translations";
import { IMG } from "../constants/images";
import { GLImage } from "../components/GLImage";

// EmailJS public identifiers (safe to ship in the browser by design).
// Set the recipient inside the EmailJS template and restrict the account to
// basicpro.net in the EmailJS dashboard so the form cannot be used as a relay.
const EMAILJS_SERVICE_ID = "service_8z2lu4g";
const EMAILJS_TEMPLATE_ID = "template_dg0w7if";
const EMAILJS_PUBLIC_KEY = "745QYWaz8LqCp0xPc";

interface FormData {
  name: string;
  email: string;
  phone: string;
  addr: string;
  type: string;
  size: string;
  freq: string;
  det: string;
}

const EMPTY: FormData = { name: "", email: "", phone: "", addr: "", type: "", size: "", freq: "", det: "" };

export function Quote({ t }: { t: Translations }) {
  const [fd, setFd] = useState<FormData>(EMPTY);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ch = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFd((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: fd.name,
          from_email: fd.email,
          phone: fd.phone,
          address: fd.addr,
          service_type: fd.type,
          size: fd.size,
          frequency: fd.freq,
          message: fd.det,
          to_email: MAIL,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setSent(true);
      setFd(EMPTY);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setError(t.ui.err);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="quote" className="section quote">
      <div className="container quote__grid">
        <div className="quote__aside">
          <p className="eyebrow" data-reveal>
            {t.form.title}
          </p>
          <h2 className="h2" data-split>
            {t.form.sub}
          </h2>
          <div className="quote__media">
            <GLImage src={IMG.quote} alt={t.form.title} className="quote__img" radius={28} />
          </div>
          <p className="quote__direct" data-reveal>
            <a href="tel:+18195800313">819-580-0313</a>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </p>
        </div>

        {sent ? (
          <div className="form-card form-card--ok" role="status">
            <p>{t.form.ok}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="form-card" data-reveal>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-name">{t.form.name} *</label>
                <input id="f-name" name="name" value={fd.name} onChange={ch} required autoComplete="name" placeholder="Jean Tremblay" />
              </div>
              <div className="field">
                <label htmlFor="f-email">{t.form.email} *</label>
                <input id="f-email" name="email" type="email" value={fd.email} onChange={ch} required autoComplete="email" placeholder="jean@exemple.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-phone">{t.form.phone}</label>
                <input id="f-phone" name="phone" type="tel" value={fd.phone} onChange={ch} autoComplete="tel" placeholder="819 000-0000" />
              </div>
              <div className="field">
                <label htmlFor="f-type">{t.form.type} *</label>
                <select id="f-type" name="type" value={fd.type} onChange={ch} required>
                  <option value="">{t.ui.select}</option>
                  {t.form.types.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-addr">{t.form.addr}</label>
              <input id="f-addr" name="addr" value={fd.addr} onChange={ch} autoComplete="street-address" placeholder="123 Rue Principale, Sherbrooke, QC" />
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-size">{t.form.size}</label>
                <input id="f-size" name="size" type="number" min="0" value={fd.size} onChange={ch} placeholder="2000" />
              </div>
              <div className="field">
                <label htmlFor="f-freq">{t.form.freq}</label>
                <select id="f-freq" name="freq" value={fd.freq} onChange={ch}>
                  <option value="">{t.ui.select}</option>
                  {t.form.freqs.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-det">{t.form.det}</label>
              <textarea id="f-det" name="det" value={fd.det} onChange={ch} rows={4} placeholder={t.form.ph} />
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn--gold btn--block" disabled={sending}>
              {sending ? t.form.sending : t.form.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
