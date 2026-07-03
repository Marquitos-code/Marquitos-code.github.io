import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAppStore } from '../../../store/useAppStore';
import { CAMERA_WAYPOINTS } from '../../../types/scene.types';

/**
 * CameraRig: Interpolates camera position along a spline curve
 * based on global scroll progress from the Zustand store.
 */
export function CameraRig() {
  const { camera } = useThree();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const setActiveSection = useAppStore((s) => s.setActiveSection);

  const positionCurve = useRef<THREE.CatmullRomCurve3>(null!);
  const lookAtCurve = useRef<THREE.CatmullRomCurve3>(null!);

  const currentPos = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3());
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  // Build spline curves from waypoints
  useEffect(() => {
    const posPoints = CAMERA_WAYPOINTS.map(
      (wp) => new THREE.Vector3(...wp.position)
    );
    const lookAtPoints = CAMERA_WAYPOINTS.map(
      (wp) => new THREE.Vector3(...wp.lookAt)
    );

    positionCurve.current = new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.5);
    lookAtCurve.current = new THREE.CatmullRomCurve3(lookAtPoints, false, 'catmullrom', 0.5);

    // Set initial camera position
    camera.position.copy(posPoints[0]);
    currentPos.current.copy(posPoints[0]);
    currentLookAt.current.copy(lookAtPoints[0]);
  }, [camera]);

  useFrame(() => {
    if (!positionCurve.current || !lookAtCurve.current) return;

    const t = Math.max(0, Math.min(1, scrollProgress));

    // Get target from curve
    positionCurve.current.getPoint(t, targetPos.current);
    lookAtCurve.current.getPoint(t, targetLookAt.current);

    // Smooth interpolation (lerp)
    currentPos.current.lerp(targetPos.current, 0.08);
    currentLookAt.current.lerp(targetLookAt.current, 0.08);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);

    // Determine active section based on progress
    const sectionIndex = Math.min(
      Math.floor(t * CAMERA_WAYPOINTS.length),
      CAMERA_WAYPOINTS.length - 1
    );
    const section = CAMERA_WAYPOINTS[sectionIndex]?.section;
    if (section) {
      setActiveSection(section);
    }
  });

  return null;
}
