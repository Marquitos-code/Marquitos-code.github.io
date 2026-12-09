import { Suspense, use, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MathUtils, PerspectiveCamera, Vector3 } from 'three';
import { buildGeometry, buildTexture, loadRelief, placePosition, places, type PlaceId } from './relief';
import { createUniforms, fragmentShader, vertexShader } from './shader';

const relief = loadRelief();

export type Anchors = RefObject<Partial<Record<PlaceId, HTMLElement | null>>>;

interface SceneProps {
  anchors: Anchors;
  still: boolean;
  onReady: () => void;
}

const WIDE = 1024;
const RISE_SECONDS = 2.2;
const placeIds = Object.keys(places) as PlaceId[];
const easeOut = (t: number) => 1 - (1 - t) ** 4;

/** Encuadre del mapa: mira desde el sureste, con Uncía delante y Llallagua al fondo. */
const shots = {
  wide: { target: new Vector3(0.4, 0.35, -1.2), radius: 11.5, azimuth: 52, elevation: 22, shift: [-0.31, -0.15] },
  narrow: { target: new Vector3(-0.2, 0.2, -0.5), radius: 14.5, azimuth: 12, elevation: 25, shift: [0, -0.26] },
};

function Relief({ anchors, still, onReady }: SceneProps) {
  const heights = use(relief);
  const { camera, size } = useThree();
  const wide = size.width >= WIDE;
  const shot = wide ? shots.wide : shots.narrow;
  const geometry = useMemo(() => buildGeometry(heights, wide ? 1 : 2), [heights, wide]);
  const texture = useMemo(() => buildTexture(heights), [heights]);
  const uniforms = useMemo(() => createUniforms(texture), [texture]);
  const grounds = useMemo(() => placeIds.map((id) => new Vector3(...placePosition(heights, id))), [heights]);
  const pointer = useRef({ x: 0, y: 0 });
  const look = useRef({ x: 0, y: 0, scroll: 0 });
  const elapsed = useRef(0);
  const point = useMemo(() => new Vector3(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => texture.dispose(), [texture]);
  useEffect(onReady, [onReady]);

  useEffect(() => {
    if (still || !window.matchMedia('(hover: hover)').matches) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [still]);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    elapsed.current += step;
    const rise = still ? 1 : easeOut(MathUtils.clamp(elapsed.current / RISE_SECONDS, 0, 1));
    uniforms.uRise.value = rise;

    const scroll = still ? 0 : MathUtils.clamp(window.scrollY / size.height, 0, 1);
    look.current.x = MathUtils.damp(look.current.x, pointer.current.x, 2.5, step);
    look.current.y = MathUtils.damp(look.current.y, pointer.current.y, 2.5, step);
    look.current.scroll = MathUtils.damp(look.current.scroll, scroll, 6, step);

    const azimuth = MathUtils.degToRad(shot.azimuth - look.current.x * 5 + (1 - rise) * 14);
    const elevation = MathUtils.degToRad(shot.elevation + look.current.y * 2 + look.current.scroll * 22);
    camera.position.set(
      shot.target.x + shot.radius * Math.cos(elevation) * Math.cos(azimuth),
      shot.target.y + shot.radius * Math.sin(elevation),
      shot.target.z + shot.radius * Math.cos(elevation) * Math.sin(azimuth),
    );
    camera.lookAt(shot.target);
    if (camera instanceof PerspectiveCamera) {
      const [x, y] = shot.shift;
      camera.setViewOffset(size.width, size.height, x * size.width, y * size.height, size.width, size.height);
    }
    camera.updateMatrixWorld();

    placeIds.forEach((id, i) => {
      const element = anchors.current[id];
      if (!element) return;
      point.copy(grounds[i]);
      point.y *= rise;
      point.project(camera);
      element.style.transform = `translate3d(${((point.x + 1) / 2) * size.width}px, ${((1 - point.y) / 2) * size.height}px, 0)`;
    });
  });

  return (
    <mesh geometry={geometry}>
      <shaderMaterial args={[{ uniforms, vertexShader, fragmentShader, transparent: true }]} />
    </mesh>
  );
}

export default function TerrainScene(props: SceneProps) {
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className="terrain">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 32, near: 0.5, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={props.still ? 'demand' : visible ? 'always' : 'never'}
      >
        <Suspense fallback={null}>
          <Relief {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}
