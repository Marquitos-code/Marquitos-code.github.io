import type { Project, Shot, SmallProject, Text } from '../types';

const files = import.meta.glob<string>('../assets/projects/*.webp', { eager: true, import: 'default' });

function shot(name: string, width: number, height: number, alt: Text): Shot {
  return {
    sm: files[`../assets/projects/${name}-sm.webp`],
    lg: files[`../assets/projects/${name}-lg.webp`],
    width,
    height,
    alt,
  };
}

export const projects: Project[] = [
  {
    id: 'vacaciones',
    title: { es: 'Sistema de licencias y vacaciones', en: 'Leave and vacation system' },
    context: {
      es: 'Proyecto de grado para la Universidad Nacional “Siglo XX”, junio a noviembre de 2026',
      en: 'Degree project for Universidad Nacional “Siglo XX”, June to November 2026',
    },
    summary: {
      es: 'La Jefatura de Personal lleva a mano la antigüedad, los días hábiles y los saldos de vacación. Este sistema los calcula y pasa cada solicitud por dos firmas, con un plazo de 24 horas hábiles.',
      en: 'The personnel office keeps seniority, working days and leave balances by hand. This system calculates them and takes each request through two signatures, with a 24-business-hour deadline.',
    },
    points: [
      {
        es: 'Al aprobarse una solicitud, emite un comprobante en PDF con un código QR para verificarlo.',
        en: 'When a request is approved, it issues a PDF voucher with a QR code to verify it.',
      },
      {
        es: 'Guarda los cambios en una bitácora encadenada con SHA-⁠256, que permite detectar si alguien alteró un registro.',
        en: 'It keeps changes in a SHA-⁠256 chained log, which makes it possible to detect an altered record.',
      },
      {
        es: 'Incluí un prototipo de avisos y firmas por Telegram, con un bot y webhooks.',
        en: 'I included a prototype for notices and signatures through Telegram, with a bot and webhooks.',
      },
      {
        es: 'Lo desarrollé en cinco sprints y lo demostré ante la Jefatura de Personal en noviembre de 2026.',
        en: 'I built it in five sprints and demonstrated it to the personnel office in November 2026.',
      },
    ],
    facts: [
      { value: { es: '174', en: '174' }, label: { es: 'comprobaciones automáticas', en: 'automated checks' } },
      { value: { es: '23', en: '23' }, label: { es: 'tablas en tercera forma normal', en: 'tables in third normal form' } },
      {
        value: { es: '< 220 ms', en: '< 220 ms' },
        label: {
          es: 'de respuesta promedio en pantallas diarias, con 300 funcionarios',
          en: 'average response on daily screens, with 300 employees',
        },
      },
    ],
    tech: ['PHP 8', 'MVC', 'MariaDB', 'JavaScript', 'Bootstrap', 'Composer', 'Dompdf', 'PhpSpreadsheet', 'Scrum'],
    shots: [
      shot('leave-approvals', 1366, 900, {
        es: 'Solicitudes que esperan la firma del superior inmediato',
        en: 'Requests waiting for the supervisor’s signature',
      }),
      shot('leave-mobile', 720, 1558, { es: 'Inicio del funcionario en el celular', en: 'Employee home screen on a phone' }),
      shot('leave-home', 1366, 900, {
        es: 'Inicio del funcionario, con su saldo de vacación',
        en: 'Employee home screen with the leave balance',
      }),
      shot('leave-record', 1366, 900, {
        es: 'Kárdex anual, con el mismo formato de la hoja rosada de papel',
        en: 'Yearly record, in the same format as the paper form',
      }),
      shot('leave-log', 1366, 900, {
        es: 'Bitácora de cambios, revisada registro por registro',
        en: 'Change log, verified record by record',
      }),
      shot('leave-dark', 1366, 900, { es: 'Modo noche', en: 'Dark mode' }),
    ],
    links: [],
    note: { es: 'Capturas con datos de prueba.', en: 'Screenshots use test data.' },
  },
  {
    id: 'monitor',
    title: { es: 'Monitor de equipos de red', en: 'Network device monitor' },
    context: { es: 'Aplicación web, julio de 2026', en: 'Web application, July 2026' },
    summary: {
      es: 'Muestra qué computadoras, impresoras y servidores de una red responden y cuáles no. Los revisa por ping de forma programada y guarda el historial de cada cambio de estado.',
      en: 'It shows which computers, printers and servers on a network respond and which do not. It pings them on a schedule and keeps a history of every status change.',
    },
    points: [
      {
        es: 'La cooperativa donde hice mis prácticas lo usó durante un tiempo.',
        en: 'The cooperative where I interned used it for a while.',
      },
      {
        es: 'API REST en .NET 8 con Clean Architecture y CQRS.',
        en: 'REST API in .NET 8 with Clean Architecture and CQRS.',
      },
      {
        es: 'Validaciones con FluentValidation y tareas programadas con Quartz.NET.',
        en: 'Validation with FluentValidation and scheduled jobs with Quartz.NET.',
      },
      {
        es: 'Panel en React con gráficos y reportes en PDF.',
        en: 'React dashboard with charts and PDF reports.',
      },
    ],
    facts: [
      { value: { es: '5 min', en: '5 min' }, label: { es: 'entre una revisión y la siguiente', en: 'between one check and the next' } },
      { value: { es: '10', en: '10' }, label: { es: 'equipos revisados a la vez', en: 'devices checked at a time' } },
      { value: { es: '2', en: '2' }, label: { es: 'reintentos antes de darlo por apagado', en: 'retries before marking it as down' } },
    ],
    tech: [
      'C#',
      '.NET 8',
      'ASP.NET Core',
      'Entity Framework Core',
      'SQLite',
      'MediatR',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
    ],
    shots: [
      shot('monitor-dashboard', 1600, 1000, {
        es: 'Resumen de la red y estado por departamento',
        en: 'Network summary and status by department',
      }),
      shot('monitor-live', 1600, 1000, { es: 'Estado actual de cada equipo', en: 'Current status of each device' }),
      shot('monitor-history', 1600, 1000, { es: 'Historial de cambios de estado', en: 'History of status changes' }),
    ],
    links: [],
    note: { es: 'Capturas con equipos de ejemplo.', en: 'Screenshots use sample devices.' },
  },
  {
    id: 'museo',
    title: { es: 'Museo virtual 3D de Radio Pío XII', en: '3D virtual museum of Radio Pío XII' },
    context: { es: 'Sitio publicado, 2026', en: 'Live website, 2026' },
    summary: {
      es: 'Radio Pío XII es la emisora del distrito minero de Siglo XX, en Llallagua, fundada en 1959. El museo cuenta su historia con objetos en 3D, narración por voz y la señal de la radio en vivo.',
      en: 'Radio Pío XII is the station of the Siglo XX mining district in Llallagua, founded in 1959. The museum tells its story with 3D objects, voice narration and the station’s live signal.',
    },
    points: [
      {
        es: 'Las siete piezas están modeladas con código: receptor, transmisor, micrófono, tocadiscos, guardatojo, carro minero y dinamita.',
        en: 'Its seven pieces are modeled in code: receiver, transmitter, microphone, turntable, miner’s helmet, ore cart and dynamite.',
      },
      {
        es: 'Un asistente con su propio buscador (BM25) responde preguntas sobre el archivo, también por voz.',
        en: 'An assistant with its own search engine (BM25) answers questions about the archive, also by voice.',
      },
      {
        es: 'La narración usa una voz neuronal boliviana, generada con un script en Python.',
        en: 'The narration uses a Bolivian neural voice, generated with a Python script.',
      },
      {
        es: 'Escribí un artículo científico sobre el proyecto con Juan Pablo Luna Felipez, Ph.D.',
        en: 'I wrote a research paper on the project with Juan Pablo Luna Felipez, Ph.D.',
      },
    ],
    facts: [
      { value: { es: '7', en: '7' }, label: { es: 'piezas 3D hechas con código', en: '3D pieces made in code' } },
      {
        value: { es: '21', en: '21' },
        label: { es: 'hechos documentados en la línea de tiempo', en: 'documented events on the timeline' },
      },
      { value: { es: '60–110 FPS', en: '60–110 FPS' }, label: { es: 'en una GeForce GT 710', en: 'on a GeForce GT 710' } },
    ],
    tech: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'Python', 'GSAP', 'Framer Motion', 'Zustand', 'Web Audio API'],
    shots: [
      shot('museum-receiver', 1600, 1000, {
        es: 'Receptor de válvulas, la primera pieza del museo',
        en: 'Valve receiver, the museum’s first piece',
      }),
      shot('museum-hall', 1600, 1000, { es: 'Sala con las siete piezas', en: 'Hall with the seven pieces' }),
      shot('museum-home', 1600, 1000, { es: 'Portada del museo', en: 'Museum home page' }),
      shot('museum-timeline', 1600, 1000, { es: 'Línea de tiempo, de 1900 a hoy', en: 'Timeline, from 1900 to today' }),
      shot('museum-network', 1600, 1000, { es: 'Mapa de las radios mineras', en: 'Map of the miners’ radio stations' }),
    ],
    links: [
      { label: { es: 'Abrir el museo', en: 'Open the museum' }, href: 'https://dev-marquitos.github.io/' },
      { label: { es: 'Código en GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Dev-Marquitos/Dev-Marquitos.github.io' },
    ],
  },
  {
    id: 'radio',
    title: { es: 'App de Radio Capital Uncía 92.7', en: 'Radio Capital Uncía 92.7 app' },
    context: { es: 'Aplicación para Android, 2026', en: 'Android application, 2026' },
    summary: {
      es: 'Una app para escuchar la emisora desde el celular. Sigue sonando en segundo plano, se controla desde la pantalla de bloqueo y se reconecta sola cuando se corta internet.',
      en: 'An app to listen to the station on a phone. It keeps playing in the background, can be controlled from the lock screen and reconnects on its own when the internet drops.',
    },
    points: [
      {
        es: 'Programación por días, con el programa que corresponde a cada hora.',
        en: 'Program guide by day, showing what is scheduled at each hour.',
      },
      {
        es: 'Temporizador de apagado y envío de saludos y pedidos a la cabina.',
        en: 'Sleep timer, and greetings and song requests sent to the studio.',
      },
      { es: 'Control del volumen del teléfono con código nativo en Kotlin.', en: 'Phone volume control with native Kotlin code.' },
    ],
    facts: [{ value: { es: 'Más de 30', en: 'Over 30' }, label: { es: 'pruebas automatizadas', en: 'automated tests' } }],
    tech: ['Flutter', 'Dart', 'Kotlin', 'just_audio', 'audio_service', 'Android'],
    shots: [
      shot('radio-live', 720, 1558, { es: 'Reproductor en vivo', en: 'Live player' }),
      shot('radio-schedule', 720, 1558, { es: 'Programación por días', en: 'Program guide by day' }),
      shot('radio-booth', 720, 1558, { es: 'Pedidos y saludos a la cabina', en: 'Requests and greetings to the studio' }),
      shot('radio-station', 720, 1558, { es: 'Información de la emisora', en: 'Station information' }),
    ],
    links: [],
  },
];

export const smallProjects: SmallProject[] = [
  {
    id: 'agente',
    year: '2026',
    title: { es: 'Agente de IA para automatizar tareas', en: 'AI agent for task automation' },
    summary: {
      es: 'Demostración en mi charla de FLISOL 2026: el agente recibe una orden y actúa en el sistema operativo, no solo responde.',
      en: 'Demo from my FLISOL 2026 talk: the agent takes an order and acts on the operating system instead of only answering.',
    },
    tech: 'OpenClaw, Ollama, Node.js, Ubuntu',
  },
  {
    id: 'whatsapp',
    year: '2026',
    title: { es: 'Asistente de WhatsApp con IA', en: 'WhatsApp assistant with AI' },
    summary: {
      es: 'En desarrollo. Busca la respuesta en los datos de un negocio y contesta a sus clientes.',
      en: 'In development. It finds the answer in a business’s own data and replies to its customers.',
    },
    tech: 'Node.js, WhatsApp Cloud API, Gemini API, RAG',
    link: { label: { es: 'Ver código', en: 'See code' }, href: 'https://github.com/Dev-Marquitos/asistente-whatsapp' },
  },
  {
    id: 'radar',
    year: '2026',
    title: { es: 'Radar de empleos remotos', en: 'Remote job radar' },
    summary: {
      es: 'Reúne ofertas de tres bolsas de trabajo y muestra en un panel qué tecnologías piden más.',
      en: 'It collects offers from three job boards and shows on a dashboard which technologies they ask for most.',
    },
    tech: 'Python, SQLite, REST, JavaScript',
    link: { label: { es: 'Ver código', en: 'See code' }, href: 'https://github.com/Dev-Marquitos/radar-empleos' },
  },
  {
    id: 'revisor',
    year: '2026',
    title: { es: 'Revisor de seguridad web', en: 'Web security checker' },
    summary: {
      es: 'Hace once revisiones a un sitio, le pone nota de la A a la F y explica cómo arreglar lo que falta.',
      en: 'It runs eleven checks on a website, grades it from A to F and explains how to fix what is missing.',
    },
    tech: 'Python, HTTP, TLS, CSP',
    link: { label: { es: 'Ver código', en: 'See code' }, href: 'https://github.com/Dev-Marquitos/revisor-web' },
  },
  {
    id: 'portafolio',
    year: '2026',
    title: { es: 'Este portafolio', en: 'This portfolio' },
    summary: {
      es: 'La portada dibuja en 3D el relieve de Llallagua y Uncía, con datos reales de altitud. GitHub Actions revisa y publica cada cambio.',
      en: 'The cover draws the landscape of Llallagua and Uncía in 3D, from real elevation data. GitHub Actions checks and publishes every change.',
    },
    tech: 'React, TypeScript, React Three Fiber, GLSL, GitHub Actions',
    link: { label: { es: 'Ver código', en: 'See code' }, href: 'https://github.com/Marquitos-code/Marquitos-code.github.io' },
  },
  {
    id: 'spots',
    year: '2026',
    title: { es: 'Spots de video hechos con código', en: 'Video spots made with code' },
    summary: { es: 'Videos en formato vertical y horizontal.', en: 'Videos in vertical and horizontal formats.' },
    tech: 'Remotion, React',
  },
  {
    id: 'asoce',
    year: '2026',
    title: { es: 'Sitio web de ASOCE UNSXX', en: 'ASOCE UNSXX website' },
    summary: {
      es: 'Página de la Asociación de Sociedades Científicas de Estudiantes.',
      en: 'Site for the association of student scientific societies.',
    },
    tech: 'HTML, CSS, JavaScript',
  },
  {
    id: 'eie',
    year: '2025',
    title: { es: 'Sitio 3D de la Escuela de Idiomas del Ejército, Uncía', en: '3D site for Escuela de Idiomas del Ejército, Uncía' },
    summary: { es: 'Recorrido virtual y vista en realidad aumentada.', en: 'Virtual tour and augmented reality view.' },
    tech: 'Three.js, Model Viewer',
    link: { label: { es: 'Abrir sitio', en: 'Open site' }, href: 'https://milanesadev.github.io/' },
  },
  {
    id: 'iot',
    year: '2025',
    title: { es: 'Monitoreo de temperatura con IoT', en: 'IoT temperature monitoring' },
    summary: {
      es: 'Artículo en coautoría, aceptado en el congreso CCBOL 2025.',
      en: 'Co-authored paper, accepted at the CCBOL 2025 conference.',
    },
    tech: 'ESP8266, PHP, MySQL',
  },
  {
    id: 'farmacia',
    year: '2025',
    title: { es: 'Inventario de farmacia', en: 'Pharmacy inventory' },
    summary: {
      es: 'Trabajo en equipo. App de demostración que avisa qué productos tienen poco stock o están por vencer.',
      en: 'Team project. Demo app that shows which products are low on stock or about to expire.',
    },
    tech: 'Flutter, Dart, Provider',
  },
  {
    id: 'posgrado',
    year: '2025',
    title: { es: 'Sitio de Posgrado UNSXX, prototipo', en: 'UNSXX graduate school site, a prototype' },
    summary: {
      es: 'Trabajo en equipo. Catálogo de programas, inscripción en línea y panel del estudiante, con datos de ejemplo.',
      en: 'Team project. Program catalog, online enrollment and student dashboard, with sample data.',
    },
    tech: 'Astro, TypeScript, Tailwind CSS',
  },
  {
    id: 'juego',
    year: '2024',
    title: { es: 'Tarde Sombría, videojuego 3D', en: 'Tarde Sombría, a 3D video game' },
    summary: {
      es: 'En tercera persona, con enemigos, barra de vida y recolección de objetos.',
      en: 'In third person, with enemies, a health bar and item collection.',
    },
    tech: 'Unity, C#',
  },
];
