import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, Layers, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { CinemaReveal, Tilt3DCard } from './MotionPrimitives';
import { PROJECTS, PROJECT_CATEGORIES, PROFILE } from '../data/portfolio';

export default function Projects({ externalProject, onClearExternalProject }) {
  const [activeCategory, setActiveCategory] = useState('Featured');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (externalProject) {
      setSelectedProject(externalProject);
      onClearExternalProject?.();
    }
  }, [externalProject, onClearExternalProject]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="py-24 sm:py-28 border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <CinemaReveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              03 · Selected Work
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
              Projects
            </h2>
          </CinemaReveal>

          <div className="flex flex-wrap gap-1 border border-[var(--border)] rounded-lg p-1 bg-[var(--surface)] backdrop-blur-md w-fit">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[var(--bg)] border border-[var(--border-strong)] -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              >
                <Tilt3DCard
                  maxTilt={5.5}
                  onClick={() => setSelectedProject(project)}
                  className="group rounded-xl p-6 h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[11px] text-[var(--muted)]">
                            {project.year}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[var(--muted)] mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                    </div>

                    <p className="mt-3 text-sm leading-[1.7] text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-xs font-mono text-[var(--accent)]">
                      {project.impact}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[11px] font-mono text-[var(--muted)] border border-[var(--border)] bg-[var(--bg)]/50"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-mono text-[var(--muted)]">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
                    >
                      Read details →
                    </button>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" /> Code
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)] font-medium transition-colors"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>
            Also maintaining Java LeetCode solutions and 25+ repositories on GitHub.
          </span>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={PROFILE.socials.dsaRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              DSA Solutions <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              All Repositories <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96, rotateX: 6 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1100 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl"
            >
              <div className="p-5 sm:p-6 border-b border-[var(--border)] flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[var(--accent)] mb-1">
                    {selectedProject.subtitle} · {selectedProject.year}
                  </p>
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selectedProject.summary}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close"
                  className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {selectedProject.architecture && (
                  <div className="rounded-lg p-4 bg-[var(--bg)] border border-[var(--border)]">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] mb-1.5">
                      <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                      Architecture
                    </p>
                    <p className="font-mono text-xs text-[var(--text)] leading-relaxed">
                      {selectedProject.architecture}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-3">
                    Key Implementation Details
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selectedProject.details.map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-[var(--accent)] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-2.5">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-3">
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                  <a
                    href={projectGithub(selectedProject)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-strong)] text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" /> Source Code
                  </a>
                  {selectedProject.secondaryGithub && (
                    <a
                      href={selectedProject.secondaryGithub}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-strong)] text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" /> Frontend Repo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function projectGithub(p) {
  return p.github;
}
