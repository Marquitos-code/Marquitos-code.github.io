import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

/**
 * Skills Orbit: Technology icons represented as glowing geometric shapes
 * orbiting in a 3D ring pattern.
 */
export function SkillsOrbit() {
  const groupRef = useRef<THREE.Group>(null);

  const skills = useMemo(
    () => [
      { name: 'React', color: '#61dafb' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Three.js', color: '#00f0ff' },
      { name: 'Python', color: '#ffd43b' },
      { name: 'HTML/CSS', color: '#e34f26' },
      { name: 'Redes', color: '#7b2ff7' },
      { name: 'IA', color: '#ffd700' },
      { name: 'Java', color: '#ed8b00' },
      { name: 'SQL', color: '#00758f' },
      { name: 'Git', color: '#f05032' },
    ],
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  const radius = 4;

  return (
    <group ref={groupRef} position={[0, 14, 0]}>
      {/* Central glowing sphere */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Orbiting skill nodes */}
      {skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.5;

        return (
          <Float
            key={skill.name}
            speed={1.5 + i * 0.1}
            rotationIntensity={0.3}
            floatIntensity={0.4}
          >
            <group position={[x, y, z]}>
              {/* Skill node */}
              <mesh>
                <boxGeometry args={[0.4, 0.4, 0.4]} />
                <meshStandardMaterial
                  color={skill.color}
                  emissive={skill.color}
                  emissiveIntensity={0.5}
                  metalness={0.7}
                  roughness={0.2}
                />
              </mesh>
              {/* Connection line to center */}
              <line>
                <bufferGeometry>
                  <bufferAttribute
                    attach="attributes-position"
                    args={[new Float32Array([0, 0, 0, -x, -y, -z]), 3]}
                  />
                </bufferGeometry>
                <lineBasicMaterial
                  color={skill.color}
                  transparent
                  opacity={0.15}
                />
              </line>
            </group>
          </Float>
        );
      })}

      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
