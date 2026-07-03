import { motion } from 'framer-motion';
import { experience } from '../../data/experience';

const typeColors: Record<string, { bg: string; border: string; text: string }> = {
  work: { bg: 'rgba(0, 240, 255, 0.1)', border: 'rgba(0, 240, 255, 0.3)', text: '#00f0ff' },
  teaching: { bg: 'rgba(123, 47, 247, 0.1)', border: 'rgba(123, 47, 247, 0.3)', text: '#7b2ff7' },
  volunteer: { bg: 'rgba(255, 215, 0, 0.1)', border: 'rgba(255, 215, 0, 0.3)', text: '#ffd700' },
  competition: { bg: 'rgba(0, 240, 255, 0.1)', border: 'rgba(0, 240, 255, 0.3)', text: '#00f0ff' },
};

const typeLabels: Record<string, string> = {
  work: '💼 Laboral',
  teaching: '🎓 Docencia',
  volunteer: '🤝 Voluntariado',
  competition: '🏆 Competencia',
};

export function ExperienceSection() {
  return (
    <section
      id="section-experience"
      className="section"
      style={{ justifyContent: 'flex-end', alignItems: 'center' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '520px', marginRight: '5%', marginLeft: 'auto' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          💼 Experiencia
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {experience.map((exp, i) => {
            const colors = typeColors[exp.type] || typeColors.work;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass"
                style={{ padding: '1.25rem', position: 'relative' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '0.95rem', color: '#e2e8f0', flex: 1, paddingRight: '1rem' }}>
                    {exp.title}
                  </h3>
                  <span
                    style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '10px',
                      fontSize: '0.6rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      background: colors.bg,
                      border: `1px solid ${colors.border}`,
                      color: colors.text,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {typeLabels[exp.type]}
                  </span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                  {exp.organization}
                </p>
                <p style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", marginBottom: '0.5rem' }}>
                  {exp.period}
                </p>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.6 }}>
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
