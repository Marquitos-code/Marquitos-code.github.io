import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { ui } from '../data/ui';
import { useLang, useT } from '../i18n';
import type { Lang } from '../types';
import { Close, Download, Menu } from './Icons';

const sections = [
  { id: 'proyectos', label: ui.nav.projects },
  { id: 'tecnologias', label: ui.nav.skills },
  { id: 'experiencia', label: ui.nav.experience },
  { id: 'contacto', label: ui.nav.contact },
];

const langs: { id: Lang; label: string }[] = [
  { id: 'es', label: 'Español' },
  { id: 'en', label: 'English' },
];

const HEADER_HEIGHT = 72;

export function Header() {
  const t = useT();
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<'top' | 'cover' | 'page'>('top');

  useEffect(() => {
    const cover = document.getElementById('inicio')!;
    const onScroll = () => {
      if (window.scrollY < 8) setPlace('top');
      else setPlace(cover.getBoundingClientRect().bottom > HEADER_HEIGHT ? 'cover' : 'page');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header" data-place={open ? 'page' : place} data-open={open}>
      <div className="header-row wrap">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          {profile.shortName}
        </a>
        <nav id="menu" className="menu" aria-label={t(ui.nav.main)}>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={() => setOpen(false)}>
              {t(section.label)}
            </a>
          ))}
          <a className="menu-cv" href={profile.cv[lang]} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            <Download />
            {t(ui.nav.cv)}
          </a>
        </nav>
        <div className="langs" role="group" aria-label={t(ui.nav.language)}>
          {langs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              lang={id}
              title={label}
              aria-label={label}
              aria-pressed={lang === id}
              onClick={() => setLang(id)}
            >
              {id.toUpperCase()}
            </button>
          ))}
        </div>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <Close /> : <Menu />}
          <span className="sr-only">{t(ui.nav.menu)}</span>
        </button>
      </div>
    </header>
  );
}
