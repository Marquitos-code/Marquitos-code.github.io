import type { Project } from '../types/content.types';

export const projects: readonly Project[] = [
  {
    id: 'cv-3d',
    title: 'Portafolio 3D Interactivo',
    description:
      'Sitio web inmersivo con tecnología 3D para la presentación profesional del curriculum vitae usando React, Three.js y React Three Fiber.',
    tags: ['React', 'Three.js', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    github: 'https://github.com/',
  },
  {
    id: 'robotica-edu',
    title: 'Plataforma de Robótica Educativa',
    description:
      'Material didáctico y proyectos de robótica desarrollados para cursos dirigidos a estudiantes de primaria.',
    tags: ['Arduino', 'Robótica', 'Educación', 'Electrónica'],
  },
  {
    id: 'soporte-ue',
    title: 'Sistema de Soporte Técnico Educativo',
    description:
      'Gestión de mantenimiento y soporte informático para unidades educativas del municipio de Llallagua.',
    tags: ['Redes', 'Soporte Técnico', 'Infraestructura'],
  },
] as const;
