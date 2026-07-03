import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { SECTION_LABELS, type SectionId } from '../../types/scene.types';

const sections: SectionId[] = [
  'hero', 'about', 'education', 'experience',
  'skills', 'awards', 'projects', 'contact',
];

const navIcons: Record<SectionId, string> = {
  hero: '🚀',
  about: '👤',
  education: '🎓',
  experience: '💼',
  skills: '🛠️',
  awards: '🏆',
  projects: '📂',
  contact: '📬',
};

export function Navigation() {
  const activeSection = useAppStore((s) => s.activeSection);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  const handleNavClick = (section: SectionId) => {
    const index = sections.indexOf(section);
    const progress = index / (sections.length - 1);
    setScrollProgress(progress);

    // Also scroll the page to the corresponding section
    const el = document.getElementById(`section-${section}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        left: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
      }}
    >
      <div
        className="glass"
        style={{
          padding: '0.75rem 0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
          borderRadius: '24px',
        }}
      >
        {sections.map((section) => {
          const isActive = activeSection === section;
          return (
            <motion.button
              key={section}
              onClick={() => handleNavClick(section)}
              onHoverStart={() => window.playHoverSound?.()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={SECTION_LABELS[section]}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: 'none',
                background: isActive
                  ? 'rgba(0, 240, 255, 0.2)'
                  : 'transparent',
                color: isActive ? '#00f0ff' : '#64748b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                position: 'relative',
              }}
            >
              {navIcons[section]}
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute',
                    left: '-2px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '20px',
                    borderRadius: '2px',
                    background: 'linear-gradient(180deg, #00f0ff, #7b2ff7)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * Mobile bottom navigation
 */
export function MobileNav() {
  const activeSection = useAppStore((s) => s.activeSection);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  const mainSections: SectionId[] = ['hero', 'about', 'skills', 'experience', 'contact'];

  const handleNavClick = (section: SectionId) => {
    const allSections: SectionId[] = [
      'hero', 'about', 'education', 'experience',
      'skills', 'awards', 'projects', 'contact',
    ];
    const index = allSections.indexOf(section);
    const progress = index / (allSections.length - 1);
    setScrollProgress(progress);

    const el = document.getElementById(`section-${section}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '0.5rem',
      }}
    >
      <div
        className="glass"
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          padding: '0.75rem 0.5rem',
          borderRadius: '20px',
          margin: '0 0.5rem',
        }}
      >
        {mainSections.map((section) => {
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              onClick={() => handleNavClick(section)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                color: isActive ? '#00f0ff' : '#64748b',
                fontSize: '0.65rem',
                fontFamily: "'Inter', sans-serif",
                transition: 'color 0.3s ease',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{navIcons[section]}</span>
              <span>{SECTION_LABELS[section]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
