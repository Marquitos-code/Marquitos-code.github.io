import { motion } from 'framer-motion';
import { technicalSkills, softSkills } from '../../data/skills';

export function SkillsSection() {
  return (
    <section id="section-skills" className="section" style={{ alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '560px', marginLeft: '5%' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          🛠️ Habilidades
        </h2>

        {/* Technical Skills */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {technicalSkills.map((category, ci) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
              className="glass"
              style={{ padding: '1.25rem' }}
            >
              <h3 style={{ fontSize: '0.9rem', color: '#e2e8f0', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{category.icon}</span>
                {category.name}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{skill.name}</span>
                      <span style={{ color: '#64748b', fontSize: '0.7rem', fontFamily: "'JetBrains Mono', monospace" }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div style={{ height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                        style={{
                          height: '100%',
                          background: 'linear-gradient(90deg, #00f0ff, #7b2ff7)',
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <h3 style={{ fontSize: '1rem', color: '#e2e8f0', marginBottom: '1rem' }}>
          Habilidades Personales
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {softSkills.map((skill, i) => (
            <motion.span
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: '20px',
                background: 'rgba(123, 47, 247, 0.1)',
                border: '1px solid rgba(123, 47, 247, 0.2)',
                color: '#c4b5fd',
                fontSize: '0.78rem',
                cursor: 'default',
                transition: 'all 0.2s ease',
              }}
            >
              {skill.icon} {skill.name}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
