import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Download,
  Sun,
  Moon,
  FolderGit2,
  X,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const commands = useMemo(() => {
    const base = [
      {
        id: 'sec-about',
        group: 'Navigate',
        label: 'About & Bento Overview',
        icon: ArrowRight,
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-experience',
        group: 'Navigate',
        label: 'Experience (Amossys & Mind Matrix)',
        icon: ArrowRight,
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-projects',
        group: 'Navigate',
        label: 'Projects Showcase',
        icon: ArrowRight,
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-skills',
        group: 'Navigate',
        label: 'Technical Skills',
        icon: ArrowRight,
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-contact',
        group: 'Navigate',
        label: 'Contact Prashanth',
        icon: ArrowRight,
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        icon: Copy,
        action: () => navigator.clipboard?.writeText(PROFILE.email),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        icon: Download,
        action: () => window.open(PROFILE.resumeUrl, '_blank', 'noreferrer'),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        icon: theme === 'dark' ? Sun : Moon,
        action: onToggleTheme,
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        icon: GithubIcon,
        action: () => window.open(PROFILE.socials.github, '_blank', 'noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        icon: LinkedinIcon,
        action: () => window.open(PROFILE.socials.linkedin, '_blank', 'noreferrer'),
      },
    ];

    const projectCmds = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `${p.title} — ${p.subtitle}`,
      icon: FolderGit2,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onSelectProject(p);
      },
    }));

    return [...base, ...projectCmds];
  }, [theme, onToggleTheme, onSelectProject]);

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, copy email..."
                className="flex-1 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center py-8 text-sm text-[var(--muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => {
                      cmd.action();
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-[var(--surface-hover)] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <cmd.icon className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] shrink-0" />
                      <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text)] truncate">
                        {cmd.label}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--muted)] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] shrink-0">
                      {cmd.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
