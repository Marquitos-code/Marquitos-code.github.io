import { motion } from 'framer-motion';
import { projects } from '../../data/projects';

export function ProjectsSection() {
  return (
    <section id="section-projects" className="section" style={{ alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '560px', marginLeft: '5%' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
          📂 Portafolio
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="glass"
              style={{
                padding: '1.5rem',
                cursor: project.github || project.url ? 'pointer' : 'default',
                transition: 'all 0.3s ease',
              }}
              onClick={() => {
                const link = project.github || project.url;
                if (link) window.open(link, '_blank');
              }}
            >
              <h3 style={{ fontSize: '1.05rem', color: '#e2e8f0', marginBottom: '0.5rem' }}>
                {project.title}
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '8px',
                      fontSize: '0.7rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      background: 'rgba(0, 240, 255, 0.08)',
                      border: '1px solid rgba(0, 240, 255, 0.15)',
                      color: '#00f0ff',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {(project.github || project.url) && (
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
                  {project.github && (
                    <span style={{ color: '#64748b', fontSize: '0.78rem' }}>
                      💻 GitHub
                    </span>
                  )}
                  {project.url && (
                    <span style={{ color: '#64748b', fontSize: '0.78rem' }}>
                      🔗 Demo
                    </span>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
