import { CinemaReveal } from './MotionPrimitives';
import { SKILL_GROUPS } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <CinemaReveal className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              04 · Stack
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
              Technical Skills
            </h2>
          </CinemaReveal>

          <CinemaReveal delay={0.08} className="md:col-span-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline"
              >
                <h3 className="sm:col-span-4 text-xs font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                  {group.title}
                </h3>
                <div className="sm:col-span-8 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium text-[var(--text-secondary)] card-surface hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
