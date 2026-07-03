// ============================================
// Scene & 3D Type Definitions
// ============================================

import type { Vector3Tuple } from 'three';

export type QualityTier = 'high' | 'medium' | 'low';

export type SectionId =
  | 'hero'
  | 'about'
  | 'education'
  | 'experience'
  | 'skills'
  | 'awards'
  | 'projects'
  | 'contact';

export interface CameraWaypoint {
  readonly position: Vector3Tuple;
  readonly lookAt: Vector3Tuple;
  readonly section: SectionId;
}

export interface SceneConfig {
  readonly particleCount: number;
  readonly enablePostProcessing: boolean;
  readonly enableShadows: boolean;
  readonly maxPixelRatio: number;
  readonly enableBloom: boolean;
}

export const QUALITY_CONFIGS: Record<QualityTier, SceneConfig> = {
  high: {
    particleCount: 800,
    enablePostProcessing: true,
    enableShadows: true,
    maxPixelRatio: 2,
    enableBloom: true,
  },
  medium: {
    particleCount: 300,
    enablePostProcessing: false,
    enableShadows: false,
    maxPixelRatio: 1.5,
    enableBloom: false,
  },
  low: {
    particleCount: 80,
    enablePostProcessing: false,
    enableShadows: false,
    maxPixelRatio: 1,
    enableBloom: false,
  },
};

export const CAMERA_WAYPOINTS: readonly CameraWaypoint[] = [
  { position: [0, 0, 18],    lookAt: [0, 0, 0],     section: 'hero' },
  { position: [6, 2, 10],    lookAt: [6, 2, 0],      section: 'about' },
  { position: [-4, 6, 12],   lookAt: [-4, 6, 0],     section: 'education' },
  { position: [0, 10, 9],    lookAt: [0, 10, 0],     section: 'experience' },
  { position: [5, 14, 14],   lookAt: [0, 14, 0],     section: 'skills' },
  { position: [-3, 18, 10],  lookAt: [-3, 18, 0],    section: 'awards' },
  { position: [3, 22, 11],   lookAt: [3, 22, 0],     section: 'projects' },
  { position: [0, 26, 8],    lookAt: [0, 26, 0],     section: 'contact' },
] as const;

export const SECTION_LABELS: Record<SectionId, string> = {
  hero: 'Inicio',
  about: 'Sobre Mí',
  education: 'Formación',
  experience: 'Experiencia',
  skills: 'Habilidades',
  awards: 'Premios',
  projects: 'Portafolio',
  contact: 'Contacto',
};
