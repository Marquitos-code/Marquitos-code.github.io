import type { Experience } from '../types/content.types';

export const experience: readonly Experience[] = [
  {
    id: 'coop-asuncion',
    title: 'Practicante Profesional',
    organization: 'Cooperativa Asunción Ltda.',
    period: 'Actualidad',
    type: 'work',
    description:
      'Prácticas profesionales en el área de sistemas e informática de la cooperativa.',
  },
  {
    id: 'aux-taller-sw',
    title: 'Auxiliar de Docencia — Taller de Desarrollo de Software',
    organization: 'Universidad Nacional "Siglo XX"',
    period: '2025',
    type: 'teaching',
    description:
      'Apoyo en la enseñanza práctica de metodologías ágiles, desarrollo de software y proyectos.',
  },
  {
    id: 'aux-estructura',
    title: 'Auxiliar de Docencia — Estructura de Datos',
    organization: 'Universidad Nacional "Siglo XX"',
    period: '2024',
    type: 'teaching',
    description:
      'Apoyo en la enseñanza de estructuras de datos, algoritmos y prácticas de laboratorio.',
  },
  {
    id: 'instructor-robotica',
    title: 'Instructor de Robótica',
    organization: 'Estudiantes de Primaria',
    period: '2024',
    type: 'volunteer',
    description:
      'Cursos de robótica dirigidos a estudiantes de nivel primario, introduciendo conceptos de programación y electrónica.',
  },
  {
    id: 'capacitador-redes',
    title: 'Capacitador en Redes de Computadoras',
    organization: 'Estudiantes de Secundaria',
    period: '2023',
    type: 'volunteer',
    description:
      'Cursos de capacitación sobre redes de computadoras para estudiantes de nivel secundario.',
  },
  {
    id: 'mantenimiento-ue',
    title: 'Soporte Técnico y Mantenimiento',
    organization: 'Unidades Educativas de Llallagua',
    period: '2023 – 2024',
    type: 'work',
    description:
      'Labores de mantenimiento y soporte informático en el Colegio Llallagua, Escuela 6 de Junio y Escuela Cleto Loayza.',
  },
] as const;
