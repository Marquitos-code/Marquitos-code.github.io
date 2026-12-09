import { studies, talks } from '../data/background';
import { jobs } from '../data/experience';
import { ui } from '../data/ui';
import { useT } from '../i18n';

export function Experience() {
  const t = useT();
  return (
    <>
      <section id="experiencia" className="section wrap">
        <div className="section-head">
          <h2>{t(ui.experience.title)}</h2>
        </div>
        <ol className="entries">
          {jobs.map((job) => (
            <li key={job.role.es}>
              <p className="entry-period">{t(job.period)}</p>
              <div>
                <h3>{t(job.role)}</h3>
                <p className="entry-place">{t(job.place)}</p>
                {job.points.length > 0 && (
                  <ul className="points">
                    {job.points.map((point) => (
                      <li key={point.es}>{t(point)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="formacion" className="section background wrap">
        <div>
          <h2>{t(ui.background.studies)}</h2>
          <ol className="studies">
            {studies.map((study) => (
              <li key={study.title.es}>
                <p className="entry-period">{t(study.period)}</p>
                <h3>{t(study.title)}</h3>
                <p className="entry-place">{t(study.place)}</p>
                {study.detail && <p>{t(study.detail)}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>{t(ui.background.talks)}</h2>
          <ul className="points talks">
            {talks.map((talk) => (
              <li key={talk.es}>{t(talk)}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
