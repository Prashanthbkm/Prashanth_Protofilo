import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Cinema-grade eased reveal with subtle 3D depth entry.
 */
export function CinemaReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotateX: 6, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1100 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * True 3D perspective tilt card with sliding specular glass reflection.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
}) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 24,
  });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x / rect.width - 0.5);
    my.set(y / rect.height - 0.5);
    ref.current.style.setProperty('--mx', `${x}px`);
    ref.current.style.setProperty('--my', `${y}px`);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`card-surface card-interactive ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smoothly counts up to a target number when scrolled into view.
 */
export function CountUp({ value, prefix = '', suffix = '', decimals = 0, duration = 1350 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    let rafId;

    const tick = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * Live ticking Bengaluru (IST) clock for subtle real-time presence.
 */
export function LiveClock({ timezone = 'Asia/Kolkata' }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Date()
          .toLocaleTimeString('en-IN', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          })
          .toUpperCase()
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return <span className="font-mono tabular-nums">{time || '--:--:--'}</span>;
}

/**
 * Subtle magnetic button wrapper — crisp spring physics.
 */
export function MagneticButton({ children, className = '', strength = 0.2 }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fixed minimalist vertical chapter indicator along right viewport edge (desktop).
 */
const CHAPTERS = [
  { id: 'home', num: '00', label: 'Intro' },
  { id: 'about', num: '01', label: 'About' },
  { id: 'experience', num: '02', label: 'Experience' },
  { id: 'projects', num: '03', label: 'Work' },
  { id: 'skills', num: '04', label: 'Stack' },
  { id: 'education', num: '05', label: 'Education' },
  { id: 'contact', num: '06', label: 'Contact' },
];

export function ChapterRail() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observers = [];
    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Chapters"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-[80] flex-col items-end gap-3"
    >
      {CHAPTERS.map((ch) => {
        const isActive = active === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            title={ch.label}
            className="group flex items-center gap-2.5 cursor-pointer"
          >
            <span
              className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-[var(--accent)] translate-x-0'
                  : 'opacity-0 group-hover:opacity-80 text-[var(--muted)] translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {ch.label}
            </span>
            <span
              className={`h-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[var(--accent)]'
                  : 'w-3 bg-[var(--border-strong)] group-hover:w-5 group-hover:bg-[var(--text-secondary)]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}

/**
 * Minimal scroll-to-top button appearing once scrolled past the hero.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-[90] w-10 h-10 rounded-full card-surface text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
