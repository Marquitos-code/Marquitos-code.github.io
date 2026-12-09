# Portafolio de Marco Calizaya

Sitio personal en español e inglés: <https://marquitos-code.github.io/>

![Portada del sitio](public/og.jpg)

La portada dibuja en 3D el relieve real de Llallagua y Uncía, en Bolivia, donde hice los proyectos que muestra.

## Tecnologías

- React 19 y TypeScript, con Vite
- React Three Fiber, y sombreadores GLSL para las curvas de nivel
- CSS propio, sin librerías de estilos
- GitHub Actions: cada cambio en `main` se revisa, se compila y se publica

## Cómo funciona el relieve

1. `src/assets/terrain/relief.bin` guarda 257 × 257 altitudes de un cuadrado de 24 km de lado.
2. `src/terrain/relief.ts` las convierte en una malla y en una textura.
3. `src/terrain/shader.ts` lee esa textura en cada píxel y traza las curvas de nivel.

Todo el contenido es HTML: la escena 3D se carga aparte y, si el navegador no tiene WebGL, se muestra un mapa fijo.

## Usarlo en tu equipo

```bash
npm install
npm run dev      # abre el sitio en modo desarrollo
npm run check    # revisa el formato y los tipos
npm run build    # genera la versión final en dist/
```

Los textos están en `src/data/`, cada uno en español y en inglés.

## Créditos

- Altitudes: SRTM, cortesía del U.S. Geological Survey, vía [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/).
- Tipografía: [Archivo](https://github.com/Omnibus-Type/Archivo), licencia SIL Open Font License.
- Logotipos: [Simple Icons](https://simpleicons.org/). Cada marca pertenece a su dueño.
