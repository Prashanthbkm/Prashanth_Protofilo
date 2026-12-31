import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CinemaReveal, Tilt3DCard } from './MotionPrimitives';
import { EXPERIENCE } from '../data/portfolio';

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 82%', 'end 58%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 sm:py-28 border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <CinemaReveal className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              02 · Experience
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
              Work History
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] max-w-[240px]">
              Delivering high-volume web analytics and AI-enabled Android software in production teams.
            </p>
          </CinemaReveal>

          <div ref={listRef} className="md:col-span-8 relative pl-6 space-y-6">
            {/* Scroll-linked champagne timeline rail */}
            <div className="absolute left-[7px] top-3 bottom-3 w-[1.5px] bg-[var(--border)]">
              <motion.div
                style={{ scaleY: lineScale }}
                className="w-full h-full bg-[var(--accent)] origin-top"
              />
            </div>

            {EXPERIENCE.map((exp, idx) => (
              <CinemaReveal key={exp.id} delay={idx * 0.08} className="relative">
                <span className="absolute -left-[22px] top-7 w-3 h-3 rounded-full bg-[var(--bg)] border-2 border-[var(--accent)]" />

                <Tilt3DCard maxTilt={4} className="rounded-xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.015em] text-[var(--text)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--muted)] shrink-0 mt-0.5">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm leading-[1.72] text-[var(--text-secondary)]">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2.5 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[var(--muted)] border border-[var(--border)] bg-[var(--bg)]/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              </CinemaReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
