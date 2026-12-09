import { useEffect } from 'react';
import { Header } from './components/Header';
import { ui } from './data/ui';
import { useLang } from './i18n';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  const lang = useLang((s) => s.lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.meta.description[lang]);
  }, [lang]);

  return (
    <>
      <a className="skip" href="#proyectos">
        {ui.nav.skip[lang]}
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
