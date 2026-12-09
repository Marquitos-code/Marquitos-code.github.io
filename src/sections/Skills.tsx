import { useState } from 'react';
import { projects, smallProjects } from '../data/projects';
import { otherPlaces, skillGroups } from '../data/skills';
import { ui } from '../data/ui';
import { useT } from '../i18n';
import type { Skill, Text } from '../types';

const key = (skill: Skill) => (typeof skill.name === 'string' ? skill.name : skill.name.es);

const places: Record<string, { label: Text; href: string }> = {
  ...otherPlaces,
  ...Object.fromEntries([...projects, ...smallProjects].map(({ id, title }) => [id, { label: title, href: `#${id}` }])),
};

export function Skills() {
  const t = useT();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="tecnologias" className="section section-tint">
      <div className="wrap">
        <div className="section-head">
          <h2>{t(ui.skills.title)}</h2>
          <p>{t(ui.skills.intro)}</p>
        </div>
        <dl className="skills">
          {skillGroups.map((group) => {
            const active = group.skills.find((skill) => key(skill) === selected);
            return (
              <div key={group.title.es} className="skill-group">
                <dt>{t(group.title)}</dt>
                <dd>
                  <ul className="chips">
                    {group.skills.map((skill) => {
                      const id = key(skill);
                      if (!skill.usedIn) return <li key={id}>{t(skill.name)}</li>;
                      return (
                        <li key={id}>
                          <button type="button" aria-expanded={selected === id} onClick={() => setSelected(selected === id ? null : id)}>
                            {t(skill.name)}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {active?.usedIn && (
                    <p className="used-in" role="status">
                      {t(ui.skills.usedIn)}:
                      {active.usedIn.map((id) => (
                        <a key={id} href={places[id].href}>
                          {t(places[id].label)}
                        </a>
                      ))}
                    </p>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
