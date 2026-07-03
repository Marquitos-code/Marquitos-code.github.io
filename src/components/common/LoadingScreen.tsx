import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function LoadingScreen() {
  const { isLoaded, loadingProgress } = useAppStore();
  const [showEnter, setShowEnter] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => setShowEnter(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  const handleEnter = () => {
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0a0f1a',
          }}
        >
          {/* Animated background gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at 30% 50%, rgba(0,240,255,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(123,47,247,0.08) 0%, transparent 50%)',
            }}
          />

          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
          >
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #00f0ff, #7b2ff7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '0.5rem',
              }}
            >
              Marco Antonio
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                color: '#94a3b8',
                fontSize: '1rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Ingeniero Informático
            </p>
          </motion.div>

          {/* Loading Bar */}
          {!showEnter && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{
                marginTop: '3rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: '200px',
                  height: '2px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #00f0ff, #7b2ff7)',
                    borderRadius: '2px',
                  }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span
                style={{
                  color: '#64748b',
                  fontSize: '0.75rem',
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Cargando experiencia... {Math.round(loadingProgress)}%
              </span>
            </motion.div>
          )}

          {/* Enter Button */}
          <AnimatePresence>
            {showEnter && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                onClick={handleEnter}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  marginTop: '3rem',
                  padding: '1rem 3rem',
                  background: 'transparent',
                  border: '1px solid rgba(0,240,255,0.4)',
                  borderRadius: '50px',
                  color: '#00f0ff',
                  fontSize: '1rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  cursor: 'pointer',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  position: 'relative',
                  zIndex: 1,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 0 20px rgba(0,240,255,0.15)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0,240,255,0.1)';
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(0,240,255,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(0,240,255,0.15)';
                }}
              >
                Explorar ✦
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
