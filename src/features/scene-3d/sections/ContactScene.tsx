import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

/**
 * Contact scene: A glowing portal/toroidal shape inviting connection
 */
export function ContactScene() {
  const torusRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.3;
      torusRef.current.rotation.z = t * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.5;
      innerRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05);
    }
  });

  return (
    <group position={[0, 26, 0]}>
      {/* Outer portal ring */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh ref={torusRef}>
          <torusGeometry args={[2, 0.08, 16, 64]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Inner energy sphere */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#7b2ff7"
          emissive="#7b2ff7"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Glow aura */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.04} />
      </mesh>

      {/* Orbiting accent spheres */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;
        return (
          <Float key={i} speed={2 + i * 0.3} floatIntensity={0.5}>
            <mesh
              position={[
                Math.cos(angle) * 3,
                Math.sin(angle) * 0.5,
                Math.sin(angle) * 3,
              ]}
            >
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#00f0ff' : '#ffd700'}
                emissive={i % 2 === 0 ? '#00f0ff' : '#ffd700'}
                emissiveIntensity={1}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}
