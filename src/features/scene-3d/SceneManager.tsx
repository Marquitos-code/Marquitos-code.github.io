import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from './components/CameraRig';
import { ParticleField } from './components/ParticleField';
import { HeroScene } from './sections/HeroScene';
import { SkillsOrbit } from './sections/SkillsOrbit';
import { AwardsScene } from './sections/AwardsScene';
import { ContactScene } from './sections/ContactScene';
import { useAppStore } from '../../store/useAppStore';
import { QUALITY_CONFIGS } from '../../types/scene.types';

/**
 * SceneManager: The main 3D canvas wrapper containing all scene elements.
 */
export function SceneManager() {
  const qualityTier = useAppStore((s) => s.qualityTier);
  const config = QUALITY_CONFIGS[qualityTier];

  return (
    <div className="canvas-container">
      <Canvas
        camera={{ fov: 60, near: 0.1, far: 100, position: [0, 0, 18] }}
        dpr={[1, config.maxPixelRatio]}
        gl={{
          antialias: qualityTier !== 'low',
          alpha: false,
          powerPreference: 'high-performance',
        }}
        style={{ background: '#0a0f1a' }}
      >
        {/* Ambient lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.5} />
        <pointLight position={[0, 5, 5]} intensity={0.4} color="#00f0ff" />
        <pointLight position={[-5, 10, -5]} intensity={0.3} color="#7b2ff7" />

        {/* Fog for depth */}
        <fog attach="fog" args={['#0a0f1a', 15, 50]} />

        {/* Camera Controller */}
        <CameraRig />

        {/* Global Particles */}
        <ParticleField />

        {/* Scene Sections */}
        <Suspense fallback={null}>
          <HeroScene />
          <SkillsOrbit />
          <AwardsScene />
          <ContactScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
