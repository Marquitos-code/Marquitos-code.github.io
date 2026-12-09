import { BufferAttribute, BufferGeometry, DataTexture, FloatType, RedFormat } from 'three';
import reliefUrl from '../assets/terrain/relief.bin?url';

/**
 * Altitudes reales alrededor de Llallagua y Uncía: 24 km de lado en 257 × 257 puntos.
 * El archivo guarda decímetros sobre 3400 m. En la escena, 1 unidad es 1 km.
 */
export const SIZE = 24;
export const GRID = 257;
const FILE_BASE = 3400;
const SCENE_BASE = 3700;
const EXAGGERATION = 2;

/** Posición de cada pueblo dentro de la cuadrícula: 0 es oeste o norte, 1 es este o sur. */
export const places = {
  siglo: [0.4583, 0.3859],
  llallagua: [0.4772, 0.3921],
  uncia: [0.567, 0.6027],
} as const;

export type PlaceId = keyof typeof places;

export async function loadRelief(): Promise<Float32Array<ArrayBuffer>> {
  const response = await fetch(reliefUrl);
  if (!response.ok) throw new Error(`No se pudo leer el relieve (${response.status})`);
  return Float32Array.from(new Uint16Array(await response.arrayBuffer()), (dm) => FILE_BASE + dm / 10);
}

const toHeight = (meters: number) => ((meters - SCENE_BASE) / 1000) * EXAGGERATION;

/** Punto de la escena que corresponde a un pueblo, apoyado sobre el suelo. */
export function placePosition(relief: Float32Array, id: PlaceId): [number, number, number] {
  const [u, v] = places[id];
  const column = Math.round(u * (GRID - 1));
  const row = Math.round(v * (GRID - 1));
  return [(u - 0.5) * SIZE, toHeight(relief[row * GRID + column]), (v - 0.5) * SIZE];
}

/** Las mismas altitudes, en metros, para que el sombreador dibuje las curvas de nivel. */
export function buildTexture(relief: Float32Array<ArrayBuffer>): DataTexture {
  const texture = new DataTexture(relief, GRID, GRID, RedFormat, FloatType);
  texture.needsUpdate = true;
  return texture;
}

/** Malla con las alturas y las normales. Con `step` 2 usa uno de cada dos puntos, para teléfonos. */
export function buildGeometry(relief: Float32Array, step: 1 | 2): BufferGeometry {
  const side = (GRID - 1) / step + 1;
  const cell = SIZE / (side - 1);
  const positions = new Float32Array(side * side * 3);
  const normals = new Float32Array(side * side * 3);
  const heightAt = (row: number, column: number) => {
    const r = Math.min(Math.max(row, 0), side - 1) * step;
    const c = Math.min(Math.max(column, 0), side - 1) * step;
    return toHeight(relief[r * GRID + c]);
  };

  for (let row = 0, i = 0; row < side; row++) {
    for (let column = 0; column < side; column++, i += 3) {
      const dx = heightAt(row, column + 1) - heightAt(row, column - 1);
      const dz = heightAt(row + 1, column) - heightAt(row - 1, column);
      const length = Math.hypot(dx, 2 * cell, dz);
      positions.set([column * cell - SIZE / 2, heightAt(row, column), row * cell - SIZE / 2], i);
      normals.set([-dx / length, (2 * cell) / length, -dz / length], i);
    }
  }

  const index = new Uint32Array((side - 1) * (side - 1) * 6);
  for (let row = 0, i = 0; row < side - 1; row++) {
    for (let column = 0; column < side - 1; column++, i += 6) {
      const a = row * side + column;
      const b = a + side;
      index.set([a, b, a + 1, a + 1, b, b + 1], i);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new BufferAttribute(normals, 3));
  geometry.setIndex(new BufferAttribute(index, 1));
  return geometry;
}
