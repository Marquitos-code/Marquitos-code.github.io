import { motion } from 'framer-motion';
import { education } from '../../data/education';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

export function EducationSection() {
  return (
    <section id="section-education" className="section" style={{ justifyContent: 'flex-start' }}>
      <motion.div {...fadeUp} style={{ maxWidth: '480px', marginLeft: '5%' }}>
        <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          🎓 Formación Académica
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass"
              style={{
                padding: '1.5rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Status indicator */}
              <div
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.65rem',
                  fontFamily: "'JetBrains Mono', monospace",
                  background: edu.status === 'completed'
                    ? 'rgba(0, 240, 255, 0.15)'
                    : 'rgba(123, 47, 247, 0.15)',
                  color: edu.status === 'completed' ? '#00f0ff' : '#7b2ff7',
                  border: `1px solid ${edu.status === 'completed' ? 'rgba(0,240,255,0.3)' : 'rgba(123,47,247,0.3)'}`,
                }}
              >
                {edu.status === 'completed' ? '✓ Completado' : '⟳ En curso'}
              </div>

              <h3 style={{ fontSize: '1.05rem', color: '#e2e8f0', marginBottom: '0.5rem', paddingRight: '6rem' }}>
                {edu.title}
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                {edu.institution}
              </p>
              <p style={{ color: '#64748b', fontSize: '0.8rem', fontFamily: "'JetBrains Mono', monospace" }}>
                {edu.year}
              </p>
              {edu.description && (
                <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.75rem', lineHeight: 1.6 }}>
                  {edu.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
