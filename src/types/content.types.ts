// ============================================
// Content Type Definitions for CV Data
// ============================================

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly objective: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly languages: readonly Language[];
  readonly socials: readonly Social[];
}

export interface Language {
  readonly name: string;
  readonly level: string;
}

export interface Social {
  readonly name: string;
  readonly url: string;
  readonly icon: string;
}

export interface Education {
  readonly id: string;
  readonly title: string;
  readonly institution: string;
  readonly year: string;
  readonly status: 'completed' | 'in-progress';
  readonly description?: string;
}

export interface Experience {
  readonly id: string;
  readonly title: string;
  readonly organization: string;
  readonly period: string;
  readonly type: 'work' | 'teaching' | 'volunteer' | 'competition';
  readonly description: string;
}

export interface SkillCategory {
  readonly name: string;
  readonly icon: string;
  readonly skills: readonly Skill[];
}

export interface Skill {
  readonly name: string;
  readonly level: number; // 0-100
}

export interface Award {
  readonly id: string;
  readonly title: string;
  readonly event: string;
  readonly year: string;
  readonly type: 'exposition' | 'competition' | 'certification' | 'community';
  readonly description: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly image?: string;
  readonly url?: string;
  readonly github?: string;
}

export interface SoftSkill {
  readonly name: string;
  readonly icon: string;
}
