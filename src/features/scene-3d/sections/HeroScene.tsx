import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text, Float } from '@react-three/drei';

/**
 * Hero 3D scene: Floating name text, orbiting geometric shapes, and glowing accents.
 */
export function HeroScene() {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const icosaRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.3;
      torusRef.current.rotation.y = t * 0.2;
    }
    if (icosaRef.current) {
      icosaRef.current.rotation.y = t * 0.4;
      icosaRef.current.position.y = Math.sin(t * 0.8) * 0.3;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = t * 0.25;
      octaRef.current.rotation.z = t * 0.3;
    }
  });

  const cyanMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#00f0ff',
        emissive: '#00f0ff',
        emissiveIntensity: 0.4,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  const purpleMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7b2ff7',
        emissive: '#7b2ff7',
        emissiveIntensity: 0.4,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffd700',
        emissive: '#ffd700',
        emissiveIntensity: 0.3,
        metalness: 0.9,
        roughness: 0.1,
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main Title */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
        <Text
          position={[0, 0.8, 0]}
          fontSize={1.2}
          font="https://fonts.gstatic.com/s/spacegrotesk/v16/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqUtEw.woff2"
          color="#e2e8f0"
          anchorX="center"
          anchorY="middle"
          maxWidth={10}
        >
          Marco Antonio
        </Text>
      </Float>

      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.3}>
        <Text
          position={[0, -0.3, 0]}
          fontSize={0.35}
          font="https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2"
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
        >
          Ingeniero Informático
        </Text>
      </Float>

      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.2}>
        <Text
          position={[0, -0.9, 0]}
          fontSize={0.2}
          font="https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2"
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          Llallagua, Potosí, Bolivia
        </Text>
      </Float>

      {/* Orbiting geometric shapes */}
      {/* Torus - top right */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={torusRef} position={[4, 2, -3]} material={cyanMaterial}>
          <torusGeometry args={[0.6, 0.2, 16, 32]} />
        </mesh>
      </Float>

      {/* Icosahedron - left */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh ref={icosaRef} position={[-4.5, -0.5, -2]} material={purpleMaterial}>
          <icosahedronGeometry args={[0.7, 0]} />
        </mesh>
      </Float>

      {/* Octahedron - bottom right */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.7}>
        <mesh ref={octaRef} position={[3.5, -2, -4]} material={goldMaterial}>
          <octahedronGeometry args={[0.5, 0]} />
        </mesh>
      </Float>

      {/* Small floating spheres as accent lights */}
      {[
        { pos: [-2, 2.5, -5] as [number, number, number], color: '#00f0ff', size: 0.15 },
        { pos: [5, 0, -6] as [number, number, number], color: '#7b2ff7', size: 0.12 },
        { pos: [-5, -2, -4] as [number, number, number], color: '#ffd700', size: 0.1 },
        { pos: [1, 3, -7] as [number, number, number], color: '#00f0ff', size: 0.08 },
        { pos: [-3, -3, -3] as [number, number, number], color: '#7b2ff7', size: 0.1 },
      ].map((sphere, i) => (
        <Float key={i} speed={1 + i * 0.3} floatIntensity={0.5 + i * 0.1}>
          <mesh position={sphere.pos}>
            <sphereGeometry args={[sphere.size, 16, 16]} />
            <meshStandardMaterial
              color={sphere.color}
              emissive={sphere.color}
              emissiveIntensity={1}
            />
          </mesh>
        </Float>
      ))}

      {/* Wireframe ring */}
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0, 0, -2]} rotation={[Math.PI / 6, 0, 0]}>
          <ringGeometry args={[3, 3.05, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.15} side={THREE.DoubleSide} />
        </mesh>
      </Float>
    </group>
  );
}
