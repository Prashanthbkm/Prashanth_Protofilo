import { useState } from 'react';
import { Copy, Check, Phone, Download, Send, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CinemaReveal, MagneticButton, Tilt3DCard } from './MotionPrimitives';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Inquiry from ${senderName.trim() || 'Hiring Team'}`
    );
    const body = encodeURIComponent(
      message.trim() || 'Hi Prashanth, I reviewed your portfolio and would like to connect.'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <CinemaReveal className="md:col-span-5 space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                06 · Contact
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]">
                Get in touch
              </h2>
            </div>

            <p className="text-sm leading-[1.78] text-[var(--text-secondary)]">
              Open to full-time Software Engineer, Java Backend, and Full-Stack
              roles. Reach out directly by email or phone.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg card-surface text-sm text-[var(--text)] cursor-pointer hover:border-[var(--accent)]/50"
              >
                <span className="font-medium truncate">{PROFILE.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--status)] shrink-0">
                    <Check className="w-3.5 h-3.5" /> Copied
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                )}
              </button>

              <a
                href={`tel:${PROFILE.phone}`}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg card-surface text-sm text-[var(--text)] hover:border-[var(--accent)]/50"
              >
                <span className="font-medium">{PROFILE.phone}</span>
                <Phone className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg card-surface text-sm text-[var(--text)] hover:border-[var(--accent)]/50"
              >
                <span className="font-medium">Download Resume (PDF)</span>
                <Download className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              </a>
            </div>

            <div className="flex items-center gap-5 pt-2 text-xs text-[var(--muted)]">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" /> GitHub
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </CinemaReveal>

          <CinemaReveal delay={0.1} className="md:col-span-7">
            <Tilt3DCard maxTilt={3.5} className="rounded-xl p-6 sm:p-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-sm font-semibold text-[var(--text)]">
                  Send a message
                </h3>
                <div>
                  <label className="block text-xs text-[var(--muted)] mb-1.5">
                    Name or company
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg)]/60 border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--muted)] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a brief note about the role or opportunity..."
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg)]/60 border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                  />
                </div>
                <MagneticButton>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Compose Email
                  </button>
                </MagneticButton>
              </form>
            </Tilt3DCard>
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
