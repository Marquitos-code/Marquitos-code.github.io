import { motion } from 'framer-motion';
import { profile } from '../../data/profile';

export function ContactSection() {
  return (
    <section
      id="section-contact"
      className="section"
      style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: '500px' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          ¿Conectamos?
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
          {profile.objective}
        </p>

        {/* Contact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          {/* Email */}
          <motion.a
            href={`mailto:${profile.email}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="glass"
            style={{
              padding: '1rem 2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              width: '100%',
              maxWidth: '380px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>✉️</span>
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Email
              </p>
              <p style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{profile.email}</p>
            </div>
          </motion.a>

          {/* Phone */}
          <motion.a
            href={`tel:${profile.phone}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="glass"
            style={{
              padding: '1rem 2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              width: '100%',
              maxWidth: '380px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>📱</span>
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Teléfono
              </p>
              <p style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{profile.phone}</p>
            </div>
          </motion.a>

          {/* Location */}
          <div
            className="glass"
            style={{
              padding: '1rem 2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              width: '100%',
              maxWidth: '380px',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>📍</span>
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Ubicación
              </p>
              <p style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{profile.location}</p>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {profile.socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <p style={{ color: '#475569', fontSize: '0.75rem', marginTop: '3rem', fontFamily: "'JetBrains Mono', monospace" }}>
          © {new Date().getFullYear()} Marco Antonio · Hecho con 💙 y Three.js
        </p>
      </motion.div>
    </section>
  );
}
