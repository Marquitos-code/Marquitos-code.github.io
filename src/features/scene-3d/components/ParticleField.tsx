import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '../../../store/useAppStore';
import { QUALITY_CONFIGS } from '../../../types/scene.types';

/**
 * Animated particle field that spans the entire scene.
 * Particles react subtly to scroll progress.
 */
export function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const qualityTier = useAppStore((s) => s.qualityTier);
  const config = QUALITY_CONFIGS[qualityTier];

  const { positions, colors, sizes } = useMemo(() => {
    const count = config.particleCount;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    const cyan = new THREE.Color('#00f0ff');
    const purple = new THREE.Color('#7b2ff7');
    const gold = new THREE.Color('#ffd700');
    const colorOptions = [cyan, purple, gold];

    for (let i = 0; i < count; i++) {
      // Spread particles across the full scene height
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 35 - 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      sz[i] = Math.random() * 2 + 0.5;
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [config.particleCount]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    meshRef.current.rotation.y = time * 0.02;
    meshRef.current.rotation.x = Math.sin(time * 0.01) * 0.05;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
