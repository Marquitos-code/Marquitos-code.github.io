import type { Award } from '../types/content.types';

export const awards: readonly Award[] = [
  {
    id: 'flisol-2026',
    title: 'Expositor en FLISOL 2026',
    event: 'Festival Latinoamericano de Instalación de Software Libre',
    year: '2026',
    type: 'exposition',
    description:
      'Expositor invitado en el Festival Latinoamericano de Instalación de Software Libre.',
  },
  {
    id: 'ccbol-2025',
    title: 'Expositor en CCBOL 2025',
    event: 'Congreso Nacional de Ciencias de la Computación — Oruro',
    year: '2025',
    type: 'exposition',
    description:
      'Invitado como expositor al Congreso Nacional de Ciencias de la Computación.',
  },
  {
    id: 'icpc',
    title: 'Competencias ICPC',
    event: 'International Collegiate Programming Contest',
    year: '2023 – 2025',
    type: 'competition',
    description:
      'Participación en competencias internacionales de programación ICPC.',
  },
  {
    id: 'ctf',
    title: 'Competencias CTF',
    event: 'Capture The Flag — Ciberseguridad',
    year: '2023 – 2025',
    type: 'competition',
    description:
      'Participación en competencias de ciberseguridad tipo Capture The Flag.',
  },
  {
    id: 'congresos-cc',
    title: 'Expositor en Congresos Académicos',
    event: 'Congresos de Ciencias de la Computación',
    year: '2024 – 2025',
    type: 'exposition',
    description:
      'Expositor en congresos y eventos académicos de Ciencias de la Computación.',
  },
  {
    id: 'articulos',
    title: 'Concursos de Artículos Científicos',
    event: 'Concursos Universitarios',
    year: '2024 – 2025',
    type: 'exposition',
    description:
      'Participación en concursos de artículos científicos a nivel universitario.',
  },
  {
    id: 'robotica-primaria',
    title: 'Instructor de Robótica',
    event: 'Cursos para Estudiantes de Primaria',
    year: '2024',
    type: 'community',
    description:
      'Instructor de cursos de robótica para estudiantes de nivel primario.',
  },
  {
    id: 'capacitador-redes',
    title: 'Capacitador en Redes',
    event: 'Capacitación para Estudiantes de Secundaria',
    year: '2023',
    type: 'community',
    description:
      'Capacitador en redes de computadoras para estudiantes de nivel secundario.',
  },
] as const;
