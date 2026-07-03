import { create } from 'zustand';
import type { SectionId, QualityTier } from '../types/scene.types';

interface AppState {
  // Navigation
  activeSection: SectionId;
  scrollProgress: number;
  isNavigating: boolean;

  // Loading
  isLoaded: boolean;
  loadingProgress: number;

  // Quality
  qualityTier: QualityTier;
  isMobile: boolean;

  // Audio
  isMuted: boolean;
  musicPlaying: boolean;

  // Actions
  setActiveSection: (section: SectionId) => void;
  setScrollProgress: (progress: number) => void;
  setIsNavigating: (nav: boolean) => void;
  setIsLoaded: (loaded: boolean) => void;
  setLoadingProgress: (progress: number) => void;
  setQualityTier: (tier: QualityTier) => void;
  setIsMobile: (mobile: boolean) => void;
  toggleMute: () => void;
  toggleMusic: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeSection: 'hero',
  scrollProgress: 0,
  isNavigating: false,
  isLoaded: false,
  loadingProgress: 0,
  qualityTier: 'high',
  isMobile: false,
  isMuted: false,
  musicPlaying: false,

  setActiveSection: (section) => set({ activeSection: section }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setIsNavigating: (nav) => set({ isNavigating: nav }),
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
  setQualityTier: (tier) => set({ qualityTier: tier }),
  setIsMobile: (mobile) => set({ isMobile: mobile }),
  toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
  toggleMusic: () => set((s) => ({ musicPlaying: !s.musicPlaying })),
}));
