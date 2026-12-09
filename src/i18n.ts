import { create } from 'zustand';
import type { Lang, Text } from './types';

const isLang = (value: string | null): value is Lang => value === 'es' || value === 'en';

/** Prioridad: ?lang= en la dirección, luego la última elección y por último el idioma del navegador. */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch {
    // sin acceso a localStorage (navegación privada estricta)
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const useLang = create<LangState>((set) => ({
  lang: initialLang(),
  setLang: (lang) => {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // la elección dura solo esta visita
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);
    set({ lang });
  },
}));

/** Devuelve la función que elige el texto del idioma activo. */
export function useT() {
  const lang = useLang((s) => s.lang);
  return (text: Text | string) => (typeof text === 'string' ? text : text[lang]);
}
