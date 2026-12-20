import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { DsaSection } from './components/DsaSection';
import { EducationSection } from './components/EducationSection';
import { Contact } from './components/Contact';

export function App() {
  // Progressive-enhancement scroll reveal fallback for browsers without view() timelines
  useEffect(() => {
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-fallback'));
    if (supportsViewTimeline || !prefersMotion) {
      for (const el of nodes) el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    for (const el of nodes) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <div className="divider" aria-hidden="true" />
        <Projects />
        <div className="divider" aria-hidden="true" />
        <Skills />
        <div className="divider" aria-hidden="true" />
        <DsaSection />
        <div className="divider" aria-hidden="true" />
        <EducationSection />
        <div className="divider" aria-hidden="true" />
        <Contact />
      </main>
    </>
  );
}

export default App;
