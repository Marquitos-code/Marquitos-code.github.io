import { motion } from 'framer-motion';
import { profile } from '../../data/profile';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

export function HeroOverlay() {
  return (
    <section
      id="section-hero"
      className="section"
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        minHeight: '100vh',
      }}
    >
      <motion.div {...fadeUp} style={{ maxWidth: '600px' }}>
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{
            position: 'absolute',
            bottom: '3rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              color: '#64748b',
              fontSize: '0.75rem',
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Desplaza para explorar
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '20px',
              height: '30px',
              borderRadius: '10px',
              border: '2px solid rgba(0, 240, 255, 0.3)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '6px',
            }}
          >
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: '3px',
                height: '8px',
                borderRadius: '2px',
                background: '#00f0ff',
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function AboutOverlay() {
  return (
    <section
      id="section-about"
      className="section"
      style={{ justifyContent: 'flex-end' }}
    >
      <motion.div
        {...fadeUp}
        className="glass"
        style={{
          maxWidth: '480px',
          padding: '2rem',
          marginRight: '5%',
          marginLeft: 'auto',
        }}
      >
        <h2
          className="text-gradient"
          style={{ fontSize: '1.8rem', marginBottom: '1rem' }}
        >
          Sobre Mí
        </h2>
        <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: '0.95rem' }}>
          {profile.summary}
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {profile.languages.map((lang) => (
            <span
              key={lang.name}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.2)',
                color: '#00f0ff',
                fontSize: '0.8rem',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {lang.name} — {lang.level}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
