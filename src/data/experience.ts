import type { Job } from '../types';

export const jobs: Job[] = [
  {
    period: { es: 'Mayo – septiembre de 2026', en: 'May – September 2026' },
    role: { es: 'Practicante profesional, Departamento de Sistemas', en: 'IT intern, Systems Department' },
    place: {
      es: 'Cooperativa de Ahorro y Crédito Abierta “Asunción” R.L., entidad financiera supervisada por la ASFI, Llallagua',
      en: 'Cooperativa de Ahorro y Crédito Abierta “Asunción” R.L., a regulated savings and credit cooperative, Llallagua',
    },
    points: [
      {
        es: 'Soporte de primer nivel a cajas, créditos, contabilidad y gerencia de la Oficina Central.',
        en: 'First-level support for tellers, loans, accounting and management at the head office.',
      },
      {
        es: 'Mantenimiento de computadoras e impresoras de red: diagnóstico, cambio de componentes y reinstalación de Windows 10 y 11.',
        en: 'Maintenance of computers and network printers: diagnosis, part replacement and reinstalling Windows 10 and 11.',
      },
      {
        es: 'Configuración de red en los puestos de trabajo, cableado UTP y diagnóstico de fallas.',
        en: 'Workstation network setup, UTP cabling and connectivity troubleshooting.',
      },
      {
        es: 'Apoyo en herramientas de monitoreo de estaciones, inventario de cámaras y control de la videovigilancia.',
        en: 'Support for workstation monitoring tools, security camera inventory and video surveillance checks.',
      },
    ],
  },
  {
    period: { es: '2024 – diciembre de 2025', en: '2024 – December 2025' },
    role: { es: 'Auxiliar de docencia', en: 'Teaching assistant' },
    place: {
      es: 'Ingeniería Informática, Universidad Nacional “Siglo XX”, Llallagua',
      en: 'Computer Engineering, Universidad Nacional “Siglo XX”, Llallagua',
    },
    points: [
      {
        es: 'Guié las prácticas de Taller de Desarrollo de Software (2025) y Estructura de Datos (2024): programación, algoritmos y arquitectura de software.',
        en: 'Guided lab sessions in Software Development Workshop (2025) and Data Structures (2024): programming, algorithms and software architecture.',
      },
    ],
  },
  {
    period: { es: 'Abril – diciembre de 2024', en: 'April – December 2024' },
    role: { es: 'Prácticas laborales', en: 'Internship' },
    place: { es: 'Radio Pío XII, Llallagua', en: 'Radio Pío XII, Llallagua' },
    points: [
      {
        es: 'Soporte técnico al personal, mantenimiento de computadoras e impresoras, y configuración de la red.',
        en: 'Technical support for staff, maintenance of computers and printers, and network setup.',
      },
    ],
  },
  {
    period: { es: '2023 – 2024', en: '2023 – 2024' },
    role: { es: 'Instructor de tecnología y soporte informático', en: 'Technology instructor and IT support' },
    place: { es: 'Unidades educativas de Llallagua', en: 'Schools in Llallagua' },
    points: [
      {
        es: 'Cursos de robótica para primaria (2024) y de redes de computadoras para secundaria (2023).',
        en: 'Robotics courses for primary school (2024) and networking courses for secondary school (2023).',
      },
      {
        es: 'Mantenimiento de equipos en el Colegio Llallagua, la U.E. 6 de Junio y la U.E. Cleto Loayza.',
        en: 'Equipment maintenance at three schools: Colegio Llallagua, 6 de Junio and Cleto Loayza.',
      },
    ],
  },
];
