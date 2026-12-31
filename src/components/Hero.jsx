import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CountUp, LiveClock, MagneticButton } from './MotionPrimitives';
import portraitImg from '../assets/prashanth.jpg';
import { PROFILE, TECH_MARQUEE } from '../data/portfolio';

const ANIMATED_STATS = [
  { num: 6.2, suffix: 'M+', decimals: 1, label: 'Records Processed', detail: 'Production analytics scale' },
  { prefix: '~', num: 80, suffix: '%', decimals: 0, label: 'Faster Loads', detail: '10–15m down to 2–3m' },
  { num: 2, suffix: '', decimals: 0, label: 'Internships', detail: 'Full-Stack & Android AI' },
  { num: 25, suffix: '+', decimals: 0, label: 'GitHub Repos', detail: 'Actively shipping code' },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);

  // Scroll-driven cinematic depth separation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  // True 3D perspective tilt + glass specular glare on portrait
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const pRotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 22,
  });
  const pRotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 22,
  });

  const handlePortraitMove = (e) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x / rect.width - 0.5);
    py.set(y / rect.height - 0.5);
    portraitRef.current.style.setProperty('--gx', `${(x / rect.width) * 100}%`);
    portraitRef.current.style.setProperty('--gy', `${(y / rect.height) * 100}%`);
  };

  const handlePortraitLeave = () => {
    px.set(0);
    py.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-32 border-b border-[var(--border)] overflow-x-clip"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="max-w-5xl w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-center pb-14"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left: Editorial monochrome cinema typography */}
          <motion.div
            style={{ y: copyScrollY }}
            className="md:col-span-7 order-2 md:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full card-surface text-xs font-mono text-[var(--muted)] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status)] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--status)]" />
              </span>
              <span>Open to SDE · Java Backend · Full-Stack</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.045em] leading-[1.02] text-[var(--text)]"
            >
              Prashanth BKM
              <span className="text-[var(--accent)]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-lg sm:text-2xl font-normal tracking-[-0.02em] text-[var(--accent)]"
            >
              Full-Stack &amp; AI Software Engineer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[15px] leading-[1.78] text-[var(--text-secondary)] max-w-xl"
            >
              Designing resilient Java &amp; Spring Boot architectures, refined React
              experiences, and safety-first RAG AI systems — from a 6.2M+ record
              analytics platform at Amossys to MediLens AI.
            </motion.p>

            {/* Primary magnetic actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-all"
                >
                  Explore Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium card-surface text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <Download className="w-4 h-4 text-[var(--accent)]" />
                  Resume PDF
                </a>
              </MagneticButton>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3 py-3 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--status)]" />
                    <span className="text-[var(--status)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Minimal meta bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-9 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--muted)]"
            >
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" /> github.com/Prashanthbkm
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" /> Bengaluru ·{' '}
                <LiveClock timezone={PROFILE.timezone} />
              </span>
            </motion.div>
          </motion.div>

          {/* Right: 3D tilted brushed-glass studio portrait plate */}
          <motion.div
            style={{ y: portraitScrollY, perspective: 1200 }}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 order-1 md:order-2 flex md:justify-end"
          >
            <motion.div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{
                rotateX: pRotateX,
                rotateY: pRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="w-60 sm:w-68 md:w-full md:max-w-[315px] group"
            >
              <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)]">
                <img
                  src={portraitImg}
                  alt="Prashanth BKM"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Realistic glass specular reflection responding to mouse */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at var(--gx, 50%) var(--gy, 35%), rgba(255,248,232,0.22), transparent 55%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
              </div>
              <div
                style={{ transform: 'translateZ(20px)' }}
                className="mt-3.5 flex items-center justify-between text-[11px] font-mono text-[var(--muted)] px-0.5"
              >
                <span>B.E. CSE · MVJCE &apos;26</span>
                <span className="text-[var(--accent)]">CGPA 8.0</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated count-up metrics bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-8 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-6"
        >
          {ANIMATED_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--text)]">
                <CountUp
                  value={stat.num}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="text-xs font-medium text-[var(--text-secondary)] mt-1">
                {stat.label}
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-0.5">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Subtle architectural stack marquee */}
      <div className="stack-marquee border-t border-[var(--border)] bg-[var(--surface)] py-3 overflow-hidden backdrop-blur-md">
        <div className="stack-marquee-track items-center gap-8">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
            <div key={`${tech}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
                {tech}
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--accent)]/45" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
