import { Color, Vector3, type Texture } from 'three';
import { GRID, SIZE } from './relief';

const defines = `
  #define SIZE ${SIZE.toFixed(1)}
  #define LAST ${GRID - 1}
`;

export const createUniforms = (relief: Texture) => ({
  uRelief: { value: relief },
  uRise: { value: 0 },
  uLow: { value: new Color('#0a2440') },
  uHigh: { value: new Color('#1b7f98') },
  uLine: { value: new Color('#3fa3b8') },
  uMajorLine: { value: new Color('#a5e9f3') },
  uLight: { value: new Vector3(-0.45, 0.55, 0.7).normalize() },
});

export const vertexShader = /* glsl */ `
  ${defines}
  uniform float uRise;
  varying vec2 vGrid;
  varying vec3 vNormal;
  varying vec3 vToCamera;

  void main() {
    vec3 p = vec3(position.x, position.y * uRise, position.z);
    vGrid = (position.xz / SIZE + 0.5) * float(LAST);
    vNormal = vec3(normal.x * uRise, normal.y, normal.z * uRise);
    vToCamera = cameraPosition - p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  ${defines}
  uniform highp sampler2D uRelief;
  uniform float uRise;
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform vec3 uLine;
  uniform vec3 uMajorLine;
  uniform vec3 uLight;
  varying vec2 vGrid;
  varying vec3 vNormal;
  varying vec3 vToCamera;

  vec4 weights(float f) {
    float g = 1.0 - f;
    return vec4(g * g * g, 4.0 - 6.0 * f * f + 3.0 * f * f * f, 4.0 - 6.0 * g * g + 3.0 * g * g * g, f * f * f) / 6.0;
  }

  // Altitud en metros con interpolación bicúbica (B-spline) de los 16 puntos vecinos, para que las curvas salgan suaves.
  float altitudeAt(vec2 grid) {
    vec2 cell = floor(grid);
    vec4 x = weights(grid.x - cell.x);
    vec4 y = weights(grid.y - cell.y);
    ivec2 first = ivec2(cell) - 1;
    float altitude = 0.0;
    for (int row = 0; row < 4; row++) {
      for (int column = 0; column < 4; column++) {
        ivec2 point = clamp(first + ivec2(column, row), ivec2(0), ivec2(LAST));
        altitude += texelFetch(uRelief, point, 0).r * x[column] * y[row];
      }
    }
    return altitude;
  }

  // Curva de nivel de ancho constante en pantalla. Se apaga donde las curvas quedan demasiado juntas.
  float contour(float altitude, float interval, float width) {
    float level = altitude / interval;
    float pixel = fwidth(level);
    float distanceToLine = abs(fract(level - 0.5) - 0.5) / max(pixel, 1e-5);
    float line = 1.0 - smoothstep(width - 0.6, width + 0.6, distanceToLine);
    return line * (1.0 - smoothstep(0.18, 0.5, pixel));
  }

  void main() {
    float altitude = altitudeAt(vGrid);
    vec3 normal = normalize(vNormal);
    float far = length(vToCamera);
    float facing = smoothstep(0.06, 0.22, dot(normal, vToCamera / far));

    float height = clamp((altitude - 3650.0) / 950.0, 0.0, 1.0);
    float light = max(dot(normal, uLight), 0.0);
    vec3 color = mix(uLow, uHigh, height * height) * (0.25 + 1.25 * light);
    color = mix(color, uLine, contour(altitude, 25.0, 0.6) * 0.42 * uRise * facing);
    color = mix(color, uMajorLine, contour(altitude, 125.0, 0.9) * 0.8 * uRise * facing);

    float radius = length(vGrid / float(LAST) - 0.5) * 2.0;
    float alpha = (1.0 - smoothstep(13.0, 24.0, far)) * (1.0 - smoothstep(0.75, 0.99, radius));
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;
