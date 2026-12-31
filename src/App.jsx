import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import Assistant from './components/Assistant';
import { BackToTop, ChapterRail } from './components/MotionPrimitives';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('pbkm-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [externalProject, setExternalProject] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      localStorage.setItem('pbkm-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[var(--text)] relative">
        <Scene3D theme={theme} />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <ChapterRail />
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects
            externalProject={externalProject}
            onClearExternalProject={() => setExternalProject(null)}
          />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
        <Assistant />
        <BackToTop />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectProject={(proj) => setExternalProject(proj)}
        />
      </div>
    </MotionConfig>
  );
}
