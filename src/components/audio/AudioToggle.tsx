import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function AudioToggle() {
  const { isMuted, toggleMute } = useAppStore();

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => window.playHoverSound?.()}
      onClick={toggleMute}
      title={isMuted ? 'Activar sonido' : 'Silenciar'}
      style={{
        position: 'fixed',
        top: '1.5rem',
        right: '1.5rem',
        zIndex: 50,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        color: isMuted ? '#64748b' : '#00f0ff',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        transition: 'all 0.3s ease',
      }}
    >
      {isMuted ? '🔈' : '🔊'}
    </motion.button>
  );
}
