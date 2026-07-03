import type { Education } from '../types/content.types';

export const education: readonly Education[] = [
  {
    id: 'ing-informatica',
    title: 'Ingeniería Informática',
    institution: 'Universidad Nacional "Siglo XX"',
    year: '2021 – Presente',
    status: 'in-progress',
    description: 'Último año de carrera. Enfoque en desarrollo de software, IA y redes.',
  },
  {
    id: 'tec-sistemas',
    title: 'Técnico Superior en Sistemas Informáticos',
    institution: 'Universidad Nacional "Siglo XX"',
    year: '2025',
    status: 'completed',
    description: 'Titulado con formación integral en sistemas informáticos.',
  },
  {
    id: 'eie-idiomas',
    title: 'Escuela de Idiomas del Ejército (E.I.E.)',
    institution: 'E.I.E.',
    year: '2do año – En curso',
    status: 'in-progress',
    description: 'Formación en inglés con nivel técnico B2.',
  },
] as const;
