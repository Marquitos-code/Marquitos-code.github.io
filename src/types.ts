export type Lang = 'es' | 'en';

/** Un texto en los dos idiomas del sitio. */
export type Text = Record<Lang, string>;

export interface Shot {
  sm: string;
  lg: string;
  width: number;
  height: number;
  alt: Text;
}

export interface Link {
  label: Text;
  href: string;
}

export interface Project {
  id: string;
  title: Text;
  context: Text;
  summary: Text;
  points: Text[];
  facts: { value: Text; label: Text }[];
  tech: string[];
  shots: Shot[];
  links: Link[];
  note?: Text;
}

export interface SmallProject {
  id: string;
  year: string;
  title: Text;
  summary: Text;
  tech: string;
  link?: Link;
}

export interface Job {
  period: Text;
  role: Text;
  place: Text;
  points: Text[];
}

export interface Study {
  period: Text;
  title: Text;
  place: Text;
  detail?: Text;
}

/** `usedIn` apunta a proyectos (por id) o a lugares de trabajo definidos en skills.ts. */
export interface Skill {
  name: Text | string;
  usedIn?: string[];
}
