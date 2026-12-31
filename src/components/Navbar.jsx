import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sun, Moon, Search, ArrowDownToLine } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [activeSection, setActiveSection] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observers = [];
    const onScrollTop = () => {
      if (window.scrollY < 260) setActiveSection(null);
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && window.scrollY >= 260) setActiveSection(id);
        },
        { rootMargin: '-36% 0px -54% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => {
      window.removeEventListener('scroll', onScrollTop);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[100] nav-bar">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Brand wordmark */}
          <a
            href="#home"
            className="text-sm font-bold tracking-[-0.02em] text-[var(--text)] hover:opacity-80 transition-opacity shrink-0"
          >
            Prashanth BKM
            <span className="text-[var(--accent)]">.</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-3 right-3 -bottom-[1px] h-[1.5px] bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onOpenPalette}
              title="Search (Ctrl+K)"
              aria-label="Open command search"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-[var(--muted)] hover:text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px]">⌘K</span>
            </button>

            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--text)] border border-transparent hover:border-[var(--border)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity shrink-0"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              Resume
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              className="md:hidden p-2 rounded-lg text-[var(--text)] hover:bg-[var(--surface-hover)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Hairline scroll indicator integrated along navbar bottom */}
        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] bg-[var(--accent)] origin-left opacity-80"
        />
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 z-[99] md:hidden bg-[var(--bg-elevated)] border-b border-[var(--border)] px-5 py-4 flex flex-col gap-1 shadow-xl"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[var(--border)] flex gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium border border-[var(--border)] text-[var(--text)] cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" /> Search
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold bg-[var(--text)] text-[var(--bg)]"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" /> Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
