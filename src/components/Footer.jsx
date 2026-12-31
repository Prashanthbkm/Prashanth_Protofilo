import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg)]/60 backdrop-blur-md py-8">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <p className="font-medium text-[var(--text-secondary)]">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>{PROFILE.location}</p>
      </div>
    </footer>
  );
}
