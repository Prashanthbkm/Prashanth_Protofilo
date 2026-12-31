import { ArrowUpRight, Layers, Server, Smartphone } from 'lucide-react';
import { CinemaReveal, Tilt3DCard } from './MotionPrimitives';
import { PROFILE } from '../data/portfolio';

const FOCUS_AREAS = [
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: 'Java, Spring Boot, RESTful APIs, native SQL query tuning, server-side pagination, JWT and OAuth2.',
  },
  {
    icon: Layers,
    title: 'Applied AI & RAG',
    desc: 'Decoupled FastAPI services, PDFBox/Tesseract OCR, FastEmbed, pgvector retrieval, and rule-based guardrails.',
  },
  {
    icon: Smartphone,
    title: 'Frontend & Mobile',
    desc: 'Refined React.js, Next.js, and TypeScript interfaces alongside Kotlin & Jetpack Compose Android apps.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28 border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <CinemaReveal className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              01 · About
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
              Background
            </h2>
          </CinemaReveal>

          <CinemaReveal delay={0.08} className="md:col-span-8 space-y-8">
            <div className="space-y-4 text-[15px] leading-[1.82] text-[var(--text-secondary)]">
              {PROFILE.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {FOCUS_AREAS.map((area) => (
                <Tilt3DCard key={area.title} maxTilt={7} className="rounded-xl p-5">
                  <area.icon className="w-4 h-4 text-[var(--accent)] mb-3" />
                  <h3 className="text-sm font-semibold text-[var(--text)] mb-1.5">
                    {area.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">
                    {area.desc}
                  </p>
                </Tilt3DCard>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-xs font-medium text-[var(--text-secondary)]">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
              >
                LeetCode <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
              >
                Download Resume <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
