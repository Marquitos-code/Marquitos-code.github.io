import type { Study, Text } from '../types';

export const studies: Study[] = [
  {
    period: { es: '2022 – 2026', en: '2022 – 2026' },
    title: { es: 'Ingeniería Informática', en: 'Computer Engineering' },
    place: { es: 'Universidad Nacional “Siglo XX”', en: 'Universidad Nacional “Siglo XX”' },
    detail: {
      es: 'Egresado 2026, defensa de grado en trámite. Menciones en Seguridad Informática y Computación Móvil.',
      en: 'Coursework completed in 2026, final degree defense pending. Specializations in Information Security and Mobile Computing.',
    },
  },
  {
    period: { es: 'Titulado en 2025', en: '2025' },
    title: { es: 'Técnico Superior en Sistemas Informáticos', en: 'Higher Technical Degree in Computer Systems' },
    place: { es: 'Instituto Técnico Superior Pío XII', en: 'Instituto Técnico Superior Pío XII' },
  },
  {
    period: { es: '2024 – en curso', en: '2024 – present' },
    title: { es: 'Inglés técnico B2', en: 'B2 technical English' },
    place: { es: 'Escuela de Idiomas del Ejército', en: 'Escuela de Idiomas del Ejército' },
    detail: {
      es: 'Técnico Medio 2026, cursando el Técnico Superior. Mi lengua materna es el español.',
      en: 'Mid-level certificate in 2026, now studying for the higher level. My native language is Spanish.',
    },
  },
  {
    period: { es: 'Cursos', en: 'Courses' },
    title: { es: 'Formación complementaria', en: 'Additional training' },
    place: {
      es: 'Oracle Next Education con Alura Latam, CAINCO y ConexiónLab',
      en: 'Oracle Next Education with Alura Latam, CAINCO and ConexiónLab',
    },
    detail: {
      es: 'Principiante en Programación, 75 horas (2022). Inmersiones en Java, Business Intelligence y Ciencia de Datos. Habilidades Digitales Verdes (2026). Reparación de celulares.',
      en: 'Beginner in Programming, 75 hours (2022). Immersions in Java, Business Intelligence and Data Science. Green Digital Skills (2026). Mobile phone repair.',
    },
  },
];

export const talks: Text[] = [
  {
    es: 'Expositor y parte del equipo organizador de FLISOL 2026. Charla: “OpenClaw: IA y Software Libre para la Automatización de Tareas”.',
    en: 'Speaker and member of the organizing team at FLISOL 2026. Talk: “OpenClaw: AI and Free Software for Task Automation”.',
  },
  {
    es: 'Expositor en el Congreso Boliviano de Ciencias de la Computación, CCBOL 2025, en Oruro.',
    en: 'Speaker at the Bolivian Congress of Computer Science, CCBOL 2025, in Oruro.',
  },
  {
    es: 'Competidor en la ICPC Bolivia, en fases preliminares y finales nacionales, y en competencias de ciberseguridad CTF.',
    en: 'Competitor in ICPC Bolivia, in preliminary rounds and national finals, and in CTF cybersecurity competitions.',
  },
  {
    es: 'Presidente de la Sociedad Científica de Estudiantes de Ingeniería Informática de la UNSXX.',
    en: 'President of the Computer Engineering Students’ Scientific Society at UNSXX.',
  },
  {
    es: 'Admitido en el Aspire Leaders Program, cohorte 3 de 2026.',
    en: 'Admitted to the Aspire Leaders Program, cohort 3 of 2026.',
  },
];
