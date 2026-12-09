import type { CSSProperties } from 'react';
import sprite from '../assets/tech.svg';
import { legend } from '../data/legend';
import { useT } from '../i18n';

/** Leyenda del mapa: cada grupo es una fila con sus logotipos. */
export function Legend() {
  const t = useT();

  return (
    <dl className="legend wrap">
      {legend.map(({ id, title, items }, row) => (
        <div key={id} className={`legend-row legend-${id}`}>
          <dt>{t(title)}</dt>
          <dd>
            <ul>
              {items.map(({ name, icon, color }, i) => (
                <li key={t(name)} style={{ '--i': row * 2 + i } as CSSProperties}>
                  <svg viewBox="0 0 24 24" style={{ color }} aria-hidden="true">
                    <use href={`${sprite}#${icon}`} />
                  </svg>
                  {t(name)}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
