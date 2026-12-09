import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ArrowDown, Download } from '../components/Icons';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { ui } from '../data/ui';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useLang, useT } from '../i18n';
import { Legend } from './Legend';
import type { PlaceId } from '../terrain/relief';
import type { Text } from '../types';

const TerrainScene = lazy(() => import('../terrain/TerrainScene'));

/** Cada bandera se clava en el pueblo donde nació el proyecto. */
const flags: { place: PlaceId; town: string; project: string; label: Text }[] = [
  { place: 'uncia', town: 'Uncía', project: 'radio', label: { es: 'App de Radio Capital', en: 'Radio Capital app' } },
  { place: 'llallagua', town: 'Llallagua', project: 'vacaciones', label: { es: 'Sistema de licencias', en: 'Leave system' } },
  { place: 'siglo', town: 'Siglo XX', project: 'museo', label: { es: 'Museo 3D de radio', en: '3D radio museum' } },
];

function hasWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

export function Hero() {
  const t = useT();
  const lang = useLang((s) => s.lang);
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const anchors = useRef<Partial<Record<PlaceId, HTMLElement | null>>>({});
  const [webgl] = useState(hasWebGL);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const stillImage = <div className="terrain terrain-image" />;

  return (
    <section id="inicio" className="cover" data-ready={ready}>
      <div className="map">
        {webgl ? (
          <ErrorBoundary fallback={stillImage}>
            <Suspense fallback={null}>
              <TerrainScene anchors={anchors} still={still} onReady={onReady} />
            </Suspense>
          </ErrorBoundary>
        ) : (
          stillImage
        )}

        <div className="cover-text wrap">
          <h1>
            {profile.nameLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <ul className="cover-roles">
            {profile.roles.map((role) => (
              <li key={role.es}>{t(role)}</li>
            ))}
          </ul>
          <p className="cover-pitch">{t(profile.pitch)}</p>
          <div className="actions">
            <a className="button button-light" href="#proyectos">
              {t(ui.hero.projects)}
              <ArrowDown />
            </a>
            <a className="button button-ghost" href={profile.cv[lang]} target="_blank" rel="noreferrer">
              {t(ui.nav.cv)}
              <Download />
            </a>
          </div>
          <p className="cover-links">
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>

        <ul className="flags" aria-label={t(ui.hero.map)}>
          {flags.map(({ place, town, project, label }) => {
            const { shots } = projects.find((p) => p.id === project)!;
            return (
              <li key={place} className={`flag flag-${place}`} ref={(element) => void (anchors.current[place] = element)}>
                <a href={`#${project}`}>
                  <img src={shots[0].sm} width={shots[0].width} height={shots[0].height} alt="" />
                  <strong>{t(label)}</strong>
                  <span>{town}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <Legend />
    </section>
  );
}
