import { CinemaReveal, Tilt3DCard } from './MotionPrimitives';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-28 border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <CinemaReveal className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              05 · Education
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
              Academic Record
            </h2>
          </CinemaReveal>

          <CinemaReveal delay={0.08} className="md:col-span-8 space-y-8">
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <Tilt3DCard key={edu.degree} maxTilt={4} className="rounded-xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[var(--text)]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        {edu.school} · {edu.location}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <p className="font-mono text-xs text-[var(--muted)]">
                        {edu.period}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[var(--accent)] mt-1">
                        {edu.score}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="card-surface rounded-xl px-6 py-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] pt-4 pb-3">
                Certifications
              </h3>
              <div className="divide-y divide-[var(--border)]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--text)]">
                        {cert.title}
                      </p>
                      <p className="text-xs text-[var(--muted)] mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--muted)] shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
