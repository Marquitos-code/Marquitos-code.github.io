import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

/**
 * Awards constellation: Stars connected by lines representing achievements
 */
export function AwardsScene() {
  const groupRef = useRef<THREE.Group>(null);

  const starPositions = useMemo(() => {
    const positions: [number, number, number][] = [
      [-2, 0, 0],
      [2, 1.5, -1],
      [-1, 2.5, -2],
      [3, 0.5, -1.5],
      [0, 3, -0.5],
      [-3, 1, -1],
      [1, -0.5, -2],
      [4, 2, -2],
    ];
    return positions;
  }, []);

  const connections = useMemo(() => {
    return [
      [0, 1], [1, 2], [2, 4], [4, 7],
      [0, 5], [1, 3], [3, 7], [5, 2],
      [6, 0], [6, 3],
    ];
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[-3, 18, 0]}>
      {/* Stars */}
      {starPositions.map((pos, i) => (
        <Float key={i} speed={1 + i * 0.2} floatIntensity={0.3}>
          <mesh position={pos}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color={i < 3 ? '#ffd700' : '#00f0ff'}
              emissive={i < 3 ? '#ffd700' : '#00f0ff'}
              emissiveIntensity={0.8}
            />
          </mesh>
          {/* Glow sphere */}
          <mesh position={pos}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshBasicMaterial
              color={i < 3 ? '#ffd700' : '#00f0ff'}
              transparent
              opacity={0.08}
            />
          </mesh>
        </Float>
      ))}

      {/* Constellation lines */}
      {connections.map(([a, b], i) => {
        const start = starPositions[a];
        const end = starPositions[b];
        const points = new Float32Array([...start, ...end]);
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[points, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#00f0ff" transparent opacity={0.12} />
          </line>
        );
      })}
    </group>
  );
}
