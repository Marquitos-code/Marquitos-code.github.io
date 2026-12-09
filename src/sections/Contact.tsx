import { useEffect, useState } from 'react';
import map from '../assets/terrain/map.webp';
import { Check, Copy, Download, Mail } from '../components/Icons';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import { useT } from '../i18n';

export function Contact() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contacto" className="contact">
      <img className="contact-map" src={map} width={2000} height={1167} alt="" loading="lazy" />
      <div className="wrap">
        <h2>{t(ui.contact.title)}</h2>
        <p className="contact-text">{t(ui.contact.text)}</p>
        <div className="actions">
          <a className="button button-light" href={`mailto:${profile.email}`}>
            {t(ui.contact.write)}
            <Mail />
          </a>
          <button type="button" className="button button-ghost" onClick={copyEmail} aria-live="polite">
            {t(copied ? ui.contact.copied : ui.contact.copy)}
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <ul className="contact-links">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.whatsapp}>WhatsApp {profile.phone}</a>
          </li>
          <li>
            <a href={profile.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={profile.github}>GitHub</a>
          </li>
          <li>
            <a href={profile.cv.es} target="_blank" rel="noreferrer">
              <Download />
              {t(ui.contact.cvEs)}
            </a>
          </li>
          <li>
            <a href={profile.cv.en} target="_blank" rel="noreferrer">
              <Download />
              {t(ui.contact.cvEn)}
            </a>
          </li>
        </ul>
        <p className="credits">
          {t(ui.footer.relief)} <a href={profile.source}>{t(ui.footer.source)}</a>
        </p>
      </div>
    </footer>
  );
}
