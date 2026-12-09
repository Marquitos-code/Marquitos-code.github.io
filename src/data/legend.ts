import type { Text } from '../types';

interface LegendItem {
  name: Text | string;
  /** Símbolo dentro de assets/tech.svg. */
  icon: string;
  color: string;
}

/** Leyenda del mapa de la portada: lo que más buscan los equipos, por grupo. */
export const legend: { id: string; title: Text; items: LegendItem[] }[] = [
  {
    id: 'agents',
    title: { es: 'IA y automatización', en: 'AI and automation' },
    items: [
      { name: { es: 'Agentes de IA', en: 'AI agents' }, icon: 'agent', color: '#f5a85b' },
      { name: { es: 'WhatsApp con IA', en: 'WhatsApp with AI' }, icon: 'whatsapp', color: '#3ddc74' },
      { name: { es: 'Bots de Telegram', en: 'Telegram bots' }, icon: 'telegram', color: '#3fb6f2' },
      { name: 'Claude Code', icon: 'claudecode', color: '#e58a68' },
      { name: 'MCP', icon: 'mcp', color: '#ffffff' },
      { name: 'Ollama', icon: 'ollama', color: '#ffffff' },
    ],
  },
  {
    id: 'models',
    title: { es: 'Modelos de IA', en: 'AI models' },
    items: [
      { name: 'ChatGPT', icon: 'openai', color: '#ffffff' },
      { name: 'Claude', icon: 'claude', color: '#e58a68' },
      { name: 'Gemini', icon: 'gemini', color: '#8ab4f8' },
      { name: 'Copilot', icon: 'copilot', color: '#ffffff' },
      { name: 'DeepSeek', icon: 'deepseek', color: '#7d92ff' },
      { name: 'Llama', icon: 'meta', color: '#4f9bff' },
      { name: 'Mistral', icon: 'mistral', color: '#ff8a3c' },
      { name: 'MiniMax', icon: 'minimax', color: '#ff6b7d' },
    ],
  },
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages' },
    items: [
      { name: 'C#', icon: 'csharp', color: '#b07df0' },
      { name: 'TypeScript', icon: 'typescript', color: '#4a94e6' },
      { name: 'JavaScript', icon: 'javascript', color: '#f7df1e' },
      { name: 'PHP', icon: 'php', color: '#9ea3ea' },
      { name: 'Python', icon: 'python', color: '#5ba9ea' },
      { name: 'Java', icon: 'java', color: '#f58a3c' },
      { name: 'Kotlin', icon: 'kotlin', color: '#a97bff' },
      { name: 'Dart', icon: 'dart', color: '#35c1f1' },
      { name: 'C++', icon: 'cplusplus', color: '#6aa8e0' },
      { name: 'SQL', icon: 'database', color: '#a5e9f3' },
    ],
  },
  {
    id: 'frameworks',
    title: { es: 'Web, móvil y 3D', en: 'Web, mobile and 3D' },
    items: [
      { name: 'React', icon: 'react', color: '#61dafb' },
      { name: '.NET', icon: 'dotnet', color: '#6f4df0' },
      { name: 'Flutter', icon: 'flutter', color: '#54c5f8' },
      { name: 'Node.js', icon: 'nodejs', color: '#7cc66a' },
      { name: 'Angular', icon: 'angular', color: '#ff5577' },
      { name: 'Laravel', icon: 'laravel', color: '#ff5f53' },
      { name: 'Tailwind CSS', icon: 'tailwind', color: '#38bdf8' },
      { name: 'Three.js', icon: 'threejs', color: '#ffffff' },
      { name: 'Unity', icon: 'unity', color: '#ffffff' },
    ],
  },
  {
    id: 'systems',
    title: { es: 'Datos, redes y seguridad', en: 'Data, networks, security' },
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', color: '#7ea2f7' },
      { name: 'SQL Server', icon: 'database', color: '#f27773' },
      { name: 'MySQL', icon: 'database', color: '#7db7df' },
      { name: 'Linux', icon: 'linux', color: '#fcc624' },
      { name: 'Proxmox', icon: 'proxmox', color: '#f08a2b' },
      { name: { es: 'Ciberseguridad', en: 'Cybersecurity' }, icon: 'shield', color: '#63dba6' },
      { name: 'Arduino', icon: 'arduino', color: '#2cc3cb' },
      { name: 'Git', icon: 'git', color: '#f5694e' },
    ],
  },
  {
    id: 'learning',
    title: { es: 'Aprendiendo ahora', en: 'Learning now' },
    items: [
      { name: 'Docker', icon: 'docker', color: '#4ba3f5' },
      { name: 'GitHub Actions', icon: 'githubactions', color: '#6fa8ff' },
      { name: 'AWS', icon: 'aws', color: '#ffad33' },
      { name: 'n8n', icon: 'n8n', color: '#f5698f' },
      { name: 'RAG', icon: 'search', color: '#a5e9f3' },
    ],
  },
];
