import { motion } from 'framer-motion';
import { awards } from '../../data/awards';

const typeStyles: Record<string, { icon: string; color: string }> = {
  exposition: { icon: '🎤', color: '#ffd700' },
  competition: { icon: '🏆', color: '#00f0ff' },
  certification: { icon: '📜', color: '#7b2ff7' },
  community: { icon: '🤝', color: '#10b981' },
};

export function AwardsSection() {
  return (
    <section id="section-awards" className="section" style={{ justifyContent: 'flex-end' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '500px', marginRight: '5%', marginLeft: 'auto' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          🏆 Premios y Participaciones
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {awards.map((award, i) => {
            const style = typeStyles[award.type] || typeStyles.exposition;
            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass"
                style={{ padding: '1rem 1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                <span style={{ fontSize: '1.5rem', flexShrink: 0, marginTop: '0.1rem' }}>
                  {style.icon}
                </span>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '0.9rem', color: '#e2e8f0', marginBottom: '0.25rem' }}>
                    {award.title}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                    {award.event}
                  </p>
                  <span
                    style={{
                      color: style.color,
                      fontSize: '0.7rem',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {award.year}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
