import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import type { Translations } from "../constants/translations";
import { MAIL } from "../constants/translations";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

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

/**
 * The form's state, kept above the page so a language switch (which rebuilds
 * the page) never erases what the visitor typed. Select values are option
 * indexes, so a choice stays selected in either language.
 */
export function useQuoteForm() {
  const [fd, setFd] = useState<FormData>(EMPTY);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  return { fd, setFd, sent, setSent, sending, setSending, failed, setFailed };
}

export type QuoteForm = ReturnType<typeof useQuoteForm>;

export function Quote({ t, form }: { t: Translations; form: QuoteForm }) {
  const { fd, setFd, sent, setSent, sending, setSending, failed, setFailed } = form;

  const ch = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFd((f) => ({ ...f, [name]: value }));
  };

  const label = (list: string[], idx: string) => (idx === "" ? "" : (list[Number(idx)] ?? ""));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setFailed(false);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: fd.name.trim(),
          from_email: fd.email.trim(),
          phone: fd.phone.trim(),
          address: fd.addr.trim(),
          service_type: label(t.form.types, fd.type),
          size: fd.size,
          frequency: label(t.form.freqs, fd.freq),
          message: fd.det.trim(),
          to_email: MAIL,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setSent(true);
      setFd(EMPTY);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };
  const error = failed ? t.ui.err : null;

  return (
    <section id="quote" className="section quote">
      <div className="container quote__grid">
        <div className="quote__aside">
          <p className="eyebrow" data-reveal>
            {t.ui.quoteEy}
          </p>
          <h2 className="h2" data-split>
            {t.form.sub}
          </h2>
          <ul className="contact-list" data-reveal>
            <li>
              <Phone size={20} aria-hidden="true" />
              <span>
                <small>{t.contact.phone}</small>
                <a href="tel:+18195800313">819-580-0313</a>
              </span>
            </li>
            <li>
              <Mail size={20} aria-hidden="true" />
              <span>
                <small>{t.contact.email}</small>
                <a href={`mailto:${MAIL}`}>{MAIL}</a>
              </span>
            </li>
            <li>
              <MapPin size={20} aria-hidden="true" />
              <span>
                <small>{t.contact.zones}</small>
                {t.contact.zonesV}
              </span>
            </li>
            <li>
              <Clock size={20} aria-hidden="true" />
              <span>
                <small>{t.contact.hours}</small>
                {t.contact.hoursV}
                <em>{t.contact.hoursN}</em>
              </span>
            </li>
          </ul>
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
                  {t.form.types.map((o, i) => (
                    <option key={o} value={String(i)}>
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
                  {t.form.freqs.map((o, i) => (
                    <option key={o} value={String(i)}>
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
            <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={sending}>
              {sending ? t.form.sending : t.form.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
