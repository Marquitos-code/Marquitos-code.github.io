import { useEffect, useCallback } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingScreen } from './components/common/LoadingScreen';
import { SceneManager } from './features/scene-3d/SceneManager';
import { Navigation, MobileNav } from './components/layout/Navigation';
import { HeroOverlay, AboutOverlay } from './features/hero/HeroOverlay';
import { EducationSection } from './features/education/EducationSection';
import { ExperienceSection } from './features/experience/ExperienceSection';
import { SkillsSection } from './features/skills/SkillsSection';
import { AwardsSection } from './features/awards/AwardsSection';
import { ProjectsSection } from './features/projects/ProjectsSection';
import { ContactSection } from './features/contact/ContactSection';
import { AudioController } from './components/audio/AudioController';
import { AudioToggle } from './components/audio/AudioToggle';
import { useAppStore } from './store/useAppStore';
import { useIsMobile } from './hooks/useMediaQuery';
import { usePerformanceTier } from './hooks/usePerformanceTier';

function App() {
  const isMobile = useIsMobile();
  const qualityTier = usePerformanceTier();
  const setIsMobile = useAppStore((s) => s.setIsMobile);
  const setQualityTier = useAppStore((s) => s.setQualityTier);
  const setIsLoaded = useAppStore((s) => s.setIsLoaded);
  const setLoadingProgress = useAppStore((s) => s.setLoadingProgress);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  // Set device / quality info
  useEffect(() => {
    setIsMobile(isMobile);
  }, [isMobile, setIsMobile]);

  useEffect(() => {
    setQualityTier(qualityTier);
  }, [qualityTier, setQualityTier]);

  // Simulate loading progress (in production, tie to asset loading)
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        setLoadingProgress(100);
        setIsLoaded(true);
        clearInterval(interval);
      } else {
        setLoadingProgress(progress);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [setLoadingProgress, setIsLoaded]);

  // Scroll -> progress mapping
  const handleScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight > 0) {
      const progress = window.scrollY / scrollHeight;
      setScrollProgress(Math.max(0, Math.min(1, progress)));
    }
  }, [setScrollProgress]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <ErrorBoundary>
      {/* Audio System */}
      <AudioController />
      <AudioToggle />

      {/* Loading Screen */}
      <LoadingScreen />

      {/* 3D Canvas (fixed background) */}
      <SceneManager />

      {/* Navigation */}
      {!isMobile ? <Navigation /> : <MobileNav />}

      {/* Content Overlay (scrollable) */}
      <div className="content-overlay">
        <HeroOverlay />
        <AboutOverlay />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <AwardsSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </ErrorBoundary>
  );
}

export default App;
