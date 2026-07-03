import type { SkillCategory, SoftSkill } from '../types/content.types';

export const technicalSkills: readonly SkillCategory[] = [
  {
    name: 'Desarrollo Web',
    icon: '🌐',
    skills: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Three.js', level: 70 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    name: 'Programación',
    icon: '💻',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'JavaScript', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'C/C++', level: 70 },
    ],
  },
  {
    name: 'Bases de Datos',
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MongoDB', level: 65 },
    ],
  },
  {
    name: 'Inteligencia Artificial',
    icon: '🤖',
    skills: [
      { name: 'Automatización con IA', level: 80 },
      { name: 'Herramientas de IA', level: 85 },
      { name: 'Prompt Engineering', level: 80 },
    ],
  },
  {
    name: 'Redes & Sistemas',
    icon: '🔧',
    skills: [
      { name: 'Redes de Computadoras', level: 75 },
      { name: 'Android Studio', level: 65 },
      { name: 'Robótica', level: 70 },
      { name: 'Soporte Técnico', level: 80 },
    ],
  },
  {
    name: 'Investigación',
    icon: '📝',
    skills: [
      { name: 'Artículos Científicos', level: 75 },
      { name: 'Gestión de Redes Sociales', level: 70 },
    ],
  },
] as const;

export const softSkills: readonly SoftSkill[] = [
  { name: 'Responsabilidad', icon: '✅' },
  { name: 'Trabajo en equipo', icon: '🤝' },
  { name: 'Aprendizaje continuo', icon: '📚' },
  { name: 'Resolución de problemas', icon: '🧩' },
  { name: 'Pensamiento analítico', icon: '🔍' },
  { name: 'Organización', icon: '📋' },
  { name: 'Adaptabilidad', icon: '🔄' },
  { name: 'Comunicación efectiva', icon: '💬' },
  { name: 'Compromiso', icon: '💪' },
  { name: 'Capacidad para enseñar', icon: '🎓' },
  { name: 'Perseverancia', icon: '🏔️' },
] as const;
