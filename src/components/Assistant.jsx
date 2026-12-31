import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, ArrowUpRight, Copy, Check } from 'lucide-react';
import { PROFILE, EXPERIENCE, PROJECTS, EDUCATION, CERTIFICATIONS } from '../data/portfolio';

const QUICK_PROMPTS = [
  'Experience',
  'MediLens AI',
  'Tech Stack',
  'Education',
  'Contact & Hire',
];

function buildReply(raw) {
  const q = raw.toLowerCase();

  if (/(hi|hello|hey|namaskara|hola|greetings)/.test(q)) {
    return {
      text: `Hi! I can quickly answer recruiter or client questions about ${PROFILE.name} — his internships, projects like MediLens AI, stack, education, or how to get in touch.`,
      action: { label: 'View Projects', href: '#projects' },
    };
  }

  if (/(medilens|medical|rag|ocr|pgvector|groq)/.test(q)) {
    const p = PROJECTS.find((item) => item.id === 'medilens-ai');
    return {
      text: `MediLens AI is Prashanth's flagship 3-tier RAG system (${p.architecture}).\n\n• Dual extraction: Apache PDFBox + Tesseract OCR\n• Semantic retrieval with FastEmbed & PostgreSQL pgvector\n• Medical safety: deterministic Java rule engine computes LOW/HIGH/NORMAL flags independently of the LLM\n• Secured with JWT + Google OAuth2`,
      action: { label: 'View on GitHub', href: p.github, external: true },
    };
  }

  if (/(analytics|amossys|amossis|6\.2|pagination|sql|gemini)/.test(q)) {
    const exp = EXPERIENCE[0];
    return {
      text: `At ${exp.company} (${exp.period}), Prashanth built a full-stack analytics platform over 6.2M+ records using Spring Boot, React.js & PostgreSQL.\n\n• Replaced heavy JPA queries with native SQL & server-side pagination (25–1,000 rows/page)\n• Cut full-dataset loading from 10–15 min to 2–3 min (~80% faster)\n• Added Gemini API natural-language KPI querying & deployed via Docker, Render & Vercel.`,
      action: { label: 'See Experience', href: '#experience' },
    };
  }

  if (/(mind matrix|namma|raste|android|kotlin|compose|firebase|mobile)/.test(q)) {
    const exp = EXPERIENCE[1];
    return {
      text: `At ${exp.company} (${exp.period}), Prashanth built Namma-Raste Health — an Android app for rural road maintenance using Kotlin, Jetpack Compose, MVVM, StateFlow & Firebase.\n\n• Earned an "Excellent" rating in the final program evaluation.`,
      action: { label: 'Open Repo', href: 'https://github.com/Prashanthbkm/Namma-Raste-Health', external: true },
    };
  }

  if (/(experience|intern|work|job|history|company)/.test(q)) {
    return {
      text: `Prashanth has completed 2 engineering internships:\n\n1. Amossys Consulting Services — Full Stack Developer Intern (Feb–May 2026): 6.2M+ record analytics platform, ~80% faster load times.\n2. Mind Matrix — Android App Development using GenAI Intern (Jan–Jun 2026): Built Namma-Raste Health, rated "Excellent".`,
      action: { label: 'Go to Experience', href: '#experience' },
    };
  }

  if (/(project|portfolio|built|github|creativeflow|travelmate|taskflow|json dataset|finance|dsa|leetcode)/.test(q)) {
    return {
      text: `Key shipped projects:\n\n• MediLens AI — 3-tier RAG medical report analyzer\n• Enterprise Analytics Platform — 6.2M+ records, live on Vercel\n• CreativeFlow AI — Next.js/TS AI creative agent (live)\n• Namma-Raste Health — Kotlin/Compose Android app\n• JSON Dataset API — Spring Boot + MySQL + Swagger + JUnit 5 (live on Render)\n• Plus TravelMate, Finance Backend, TaskFlow & active Java LeetCode DSA repo.`,
      action: { label: 'Browse Projects', href: '#projects' },
    };
  }

  if (/(skill|stack|tech|java|spring|react|python|database|docker|cloud)/.test(q)) {
    return {
      text: `Core Technical Stack:\n\n• Languages: Java, Python, JavaScript, TypeScript, SQL, Kotlin\n• Backend & Web: Spring Boot, React.js, Next.js, FastAPI, REST APIs, Node.js\n• Databases: PostgreSQL (pgvector), MySQL, MongoDB, Firebase\n• AI & OCR: RAG, Gemini API, Groq API, FastEmbed, PDFBox, Tesseract OCR\n• Quality & Cloud: JUnit 5, Mockito, Postman, Swagger, Docker, Render, Vercel, JWT, OAuth2.`,
      action: { label: 'View Skills', href: '#skills' },
    };
  }

  if (/(education|college|degree|cgpa|cert|mvj|diploma|iit|infosys|apna)/.test(q)) {
    const edu = EDUCATION[0];
    const certs = CERTIFICATIONS.map((c) => `• ${c.title} (${c.issuer})`).join('\n');
    return {
      text: `Education:\n• ${edu.degree} — ${edu.school} (${edu.period}, ${edu.score})\n• ${EDUCATION[1].degree} — ${EDUCATION[1].school} (${EDUCATION[1].score})\n\nCertifications:\n${certs}`,
      action: { label: 'See Education', href: '#education' },
    };
  }

  if (/(resume|cv|pdf|download)/.test(q)) {
    return {
      text: `You can view or download Prashanth's latest resume PDF directly below.`,
      action: { label: 'Open Resume PDF', href: PROFILE.resumeUrl, external: true },
    };
  }

  if (/(hire|contact|email|phone|call|reach|freelance|available|role|salary)/.test(q)) {
    return {
      text: `Prashanth is open to SDE, Java Backend, and Full-Stack roles (as well as freelance projects).\n\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• Location: ${PROFILE.location}`,
      copyEmail: true,
      action: { label: 'Go to Contact', href: '#contact' },
    };
  }

  return {
    text: `I can help with Prashanth's Experience, MediLens AI, Projects, Tech Stack, Education, Resume, or Contact details. Try one of the quick options below!`,
    action: { label: 'Explore Work', href: '#projects' },
  };
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `Hi — I'm Prashanth's portfolio assistant. Ask about his experience, projects, stack, or availability.`,
    },
  ]);

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = (text) => {
    const clean = (text ?? input).trim();
    if (!clean || typing) return;

    const userMsg = { id: Date.now(), sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = buildReply(clean);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', ...reply },
      ]);
      setTyping(false);
    }, 360);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <>
      {/* Minimalist floating launcher (bottom-left to avoid BackToTop) */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.45 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant' : 'Open portfolio assistant'}
        className="fixed bottom-6 left-5 sm:left-6 z-[110] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full card-surface text-[var(--text)] hover:border-[var(--accent)] shadow-xl cursor-pointer group"
      >
        {open ? (
          <X className="w-4 h-4 text-[var(--accent)]" />
        ) : (
          <MessageSquare className="w-4 h-4 text-[var(--accent)]" />
        )}
        <span className="text-xs font-medium tracking-tight hidden sm:inline">
          {open ? 'Close' : 'Ask Assistant'}
        </span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1000 }}
            className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-6 sm:w-[365px] h-[490px] max-h-[70vh] z-[110] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-solid)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[var(--status)]" />
                <div>
                  <p className="text-xs font-semibold text-[var(--text)] leading-none">
                    Portfolio Assistant
                  </p>
                  <p className="text-[10px] font-mono text-[var(--muted)] mt-1">
                    Prashanth BKM · Instant Q&amp;A
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-[13px] leading-[1.6] whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-[var(--text)] text-[var(--bg)] font-medium rounded-br-sm'
                        : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  {(m.action || m.copyEmail) && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.action && (
                        <a
                          href={m.action.href}
                          target={m.action.external ? '_blank' : undefined}
                          rel={m.action.external ? 'noreferrer' : undefined}
                          onClick={() => {
                            if (!m.action.external) setOpen(false);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono border border-[var(--border-strong)] text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                        >
                          {m.action.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {m.copyEmail && (
                        <button
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-[var(--status)]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copy Email
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse [animation-delay:240ms]" />
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompt chips */}
            <div className="px-3 py-2 border-t border-[var(--border)] flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendMessage(chip)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[var(--muted)] hover:text-[var(--accent)] border border-[var(--border)] hover:border-[var(--accent)]/40 whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-[var(--border)] flex items-center gap-2 bg-[var(--surface-solid)]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, hiring..."
                className="flex-1 px-3 py-2 rounded-lg text-xs sm:text-[13px] bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send"
                className="p-2 rounded-lg bg-[var(--text)] text-[var(--bg)] disabled:opacity-35 hover:opacity-90 transition-opacity cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
