import { useState } from 'react';
import { Gallery } from '../components/Gallery';
import { ArrowOut, Images } from '../components/Icons';
import { projects, smallProjects } from '../data/projects';
import { ui } from '../data/ui';
import { useT } from '../i18n';
import type { Project } from '../types';

/** Cuántas capturas se ven sin abrir la galería. */
const preview: Record<string, number> = { vacaciones: 2, monitor: 2, museo: 2, radio: 3 };

function ProjectCase({ project, onOpen }: { project: Project; onOpen: (index: number) => void }) {
  const t = useT();
  return (
    <article id={project.id} className={`case case-${project.id}`}>
      <div className="case-text">
        <h3>{t(project.title)}</h3>
        <p className="case-context">{t(project.context)}</p>
        <p>{t(project.summary)}</p>
        <ul className="points">
          {project.points.map((point) => (
            <li key={point.es}>{t(point)}</li>
          ))}
        </ul>
        <dl className="facts">
          {project.facts.map((fact) => (
            <div key={fact.label.es}>
              <dt>{t(fact.label)}</dt>
              <dd>{t(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="case-media">
        <button type="button" className="stage" onClick={() => onOpen(0)} aria-label={`${t(ui.projects.shots)}: ${t(project.title)}`}>
          {project.shots.slice(0, preview[project.id]).map((shot) => (
            <img
              key={shot.lg}
              src={shot.lg}
              srcSet={`${shot.sm} ${shot.width > 1000 ? 800 : 360}w, ${shot.lg} ${shot.width}w`}
              sizes={shot.width > 1000 ? '(min-width: 1024px) 640px, 90vw' : '240px'}
              width={shot.width}
              height={shot.height}
              alt=""
              loading="lazy"
            />
          ))}
        </button>
        <div className="case-links">
          <button type="button" className="link" onClick={() => onOpen(0)}>
            <Images />
            {t(ui.projects.shots)} ({project.shots.length})
          </button>
          {project.links.map((link) => (
            <a key={link.href} className="link" href={link.href}>
              {t(link.label)}
              <ArrowOut />
            </a>
          ))}
          {project.note && <small>{t(project.note)}</small>}
        </div>
        <ul className="chips">
          {project.tech.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects() {
  const t = useT();
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

  return (
    <section id="proyectos" className="section wrap">
      <div className="section-head">
        <h2>{t(ui.projects.title)}</h2>
        <p>{t(ui.projects.intro)}</p>
      </div>

      {projects.map((project) => (
        <ProjectCase key={project.id} project={project} onOpen={(index) => setOpen({ project, index })} />
      ))}

      <h3 className="others-title">{t(ui.projects.others)}</h3>
      <ul className="others">
        {smallProjects.map((project) => (
          <li key={project.id} id={project.id}>
            <span className="others-year">{project.year}</span>
            <div>
              <h4>{t(project.title)}</h4>
              <p>{t(project.summary)}</p>
            </div>
            <span className="others-tech">{project.tech}</span>
            {project.link && (
              <a className="link" href={project.link.href} aria-label={`${t(project.link.label)}: ${t(project.title)}`}>
                {t(project.link.label)}
                <ArrowOut />
              </a>
            )}
          </li>
        ))}
      </ul>

      {open && <Gallery project={open.project} start={open.index} onClose={() => setOpen(null)} />}
    </section>
  );
}
