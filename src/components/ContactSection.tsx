import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const TOPIC_OPTIONS = [
  'Internship',
  'Project / collaboration',
  'CTF / practice',
  'Just saying hi',
] as const;

type TopicOption = (typeof TOPIC_OPTIONS)[number];

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [topic, setTopic] = useState<TopicOption>('Internship');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'sending' | 'success' | 'activation' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  async function handleCopy(value: string, key: 'email' | 'phone') {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, and message before sending.',
      });
      return;
    }

    setStatus({ type: 'sending', message: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
          _subject: `Portfolio Inquiry — ${topic} (from ${trimmedName})`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const rawMsg = typeof data.message === 'string' ? data.message : '';
      const isSuccess = data.success === true || data.success === 'true';

      if (rawMsg.toLowerCase().includes('activat')) {
        setStatus({
          type: 'activation',
          message: `One-time setup email sent to ${PROFILE.email}. Click "Activate Form" in your inbox once — after that, every message arrives automatically!`,
        });
        return;
      }

      if (!response.ok || !isSuccess) {
        throw new Error(rawMsg || 'Failed to deliver message');
      }

      setName('');
      setEmail('');
      setMessage('');
      setTopic('Internship');
      setStatus({
        type: 'success',
        message: `Sent automatically to ${PROFILE.email}! Thanks for reaching out.`,
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send right now. Please check your connection or email ${PROFILE.email} directly.`,
      });
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <SectionHeading
        kicker="Contact"
        title="Get in touch"
        subtitle="Open to cybersecurity internships, SOC analyst roles, CTFs, and collaborative security projects."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] items-stretch">
        {/* Left: Direct contact info cards */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-5 rounded-2xl border border-[#3a1920] bg-[#120709] p-6 sm:p-8"
        >
          <div className="divide-y divide-[#3a1920]/70">
            {/* Email */}
            <div className="flex flex-wrap items-center gap-4 pb-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#ff2e4d]/35 bg-[#ff2e4d]/10 text-[#ff4d67]">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#b89ca2]">Email Address</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-sm font-semibold text-white transition-colors hover:text-[#ff6b7f]"
                >
                  {PROFILE.email}
                </a>
                <p className="text-xs text-[#b89ca2]">{PROFILE.universityEmail}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#3a1920] bg-[#1a0a0e] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#ff2e4d] whitespace-nowrap"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#ff4d67]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex flex-wrap items-center gap-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#ff2e4d]/35 bg-[#ff2e4d]/10 text-[#ff4d67]">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#b89ca2]">Phone</p>
                <p className="font-mono text-sm font-semibold text-white tabular-nums">
                  {PROFILE.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#3a1920] bg-[#1a0a0e] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#ff2e4d] whitespace-nowrap"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#ff4d67]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#ff2e4d]/35 bg-[#ff2e4d]/10 text-[#ff4d67]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#b89ca2]">Location</p>
                <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
              </div>
            </div>
          </div>

          {/* Social cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#3a1920] bg-[#1a0a0e] px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#ff2e4d]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Github className="h-5 w-5 shrink-0 text-[#ff4d67]" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">GitHub</p>
                  <p className="truncate text-[11px] text-[#b89ca2]">abdullah-cybersec-collab</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#b89ca2] transition-colors group-hover:text-[#ff4d67]" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#3a1920] bg-[#1a0a0e] px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-[#ff2e4d]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Linkedin className="h-5 w-5 shrink-0 text-[#ff4d67]" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">LinkedIn</p>
                  <p className="truncate text-[11px] text-[#b89ca2]">abdullah-ansar</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#b89ca2] transition-colors group-hover:text-[#ff4d67]" />
            </a>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#3a1920] bg-[#120709] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff2e4d] text-white shadow-[0_8px_24px_rgba(255,46,77,0.4)]">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
              <p className="text-xs text-[#b89ca2]">Delivered straight to my inbox.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Row 1: Name & Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                id="contact-name"
                name="name"
                aria-label="Your name"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full scroll-mt-32 rounded-xl border border-[#3a1920] bg-[#080304] px-4 py-3.5 text-sm text-white placeholder:text-[#8f7178] transition-colors focus:border-[#ff2e4d] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ff2e4d]"
              />

              <input
                name="email"
                type="email"
                aria-label="Your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-xl border border-[#3a1920] bg-[#080304] px-4 py-3.5 text-sm text-white placeholder:text-[#8f7178] transition-colors focus:border-[#ff2e4d] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ff2e4d]"
              />
            </div>

            {/* Row 2: Custom themed Topic Dropdown */}
            <div ref={dropdownRef} className="relative">
              <input type="hidden" name="topic" value={topic} />
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-label="Select topic"
                onClick={() => setDropdownOpen((open) => !open)}
                className={`flex w-full items-center justify-between rounded-xl border bg-[#080304] px-4 py-3.5 text-left text-sm font-medium text-white transition-colors focus:outline-none ${
                  dropdownOpen
                    ? 'border-[#ff2e4d] ring-1 ring-[#ff2e4d]'
                    : 'border-[#3a1920] hover:border-[#5a2430]'
                }`}
              >
                <span>{topic}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#e6d6da] transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#ff4d67]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label="Inquiry topic options"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-[#5a2430] bg-[#0e0608] py-1.5 shadow-[0_22px_50px_rgba(0,0,0,0.85)]"
                  >
                    {TOPIC_OPTIONS.map((option) => {
                      const active = option === topic;
                      return (
                        <li key={option} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onClick={() => {
                              setTopic(option);
                              setDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                              active
                                ? 'bg-[#ff2e4d] font-semibold text-white'
                                : 'text-[#e6d6da] hover:bg-[#1f0c11] hover:text-white'
                            }`}
                          >
                            <span>{option}</span>
                            {active && <Check className="h-4 w-4 shrink-0" />}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Row 3: Message */}
            <textarea
              name="message"
              aria-label="Message"
              required
              maxLength={3000}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What do you need?"
              className="w-full resize-y rounded-xl border border-[#3a1920] bg-[#080304] px-4 py-3.5 text-sm text-white placeholder:text-[#8f7178] transition-colors focus:border-[#ff2e4d] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ff2e4d]"
            />

            {/* Honeypot spam protection */}
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            {/* Row 4: Full-width rounded CTA matching reference */}
            <motion.button
              type="submit"
              whileHover={{ y: -1, scale: 1.008 }}
              whileTap={{ scale: 0.99 }}
              disabled={status.type === 'sending'}
              className="btn-shimmer group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2e4d] via-[#ff415c] to-[#ff2e4d] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_34px_rgba(255,46,77,0.42)] transition-all hover:shadow-[0_18px_40px_rgba(255,46,77,0.55)] disabled:opacity-65"
            >
              {status.type === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending to inbox...</span>
                </>
              ) : (
                <>
                  <span>Send it to my inbox</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </motion.button>

            <AnimatePresence mode="wait">
              {status.message && (
                <motion.div
                  key={status.type}
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-[#ff2e4d]/40 bg-[#ff2e4d]/10 text-[#ffd4da]'
                      : status.type === 'activation'
                        ? 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                        : 'border-[#ff4d67]/40 bg-[#2a0c12] text-[#ff9aa9]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d67]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p>{status.message}</p>
                    {status.type === 'error' && (
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          `Portfolio Inquiry — ${topic}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nEmail: ${email}\n\n${message}`
                        )}`}
                        className="mt-1 inline-flex items-center gap-1 font-semibold text-white underline hover:text-[#ff6b7f]"
                      >
                        <span>Open email app instead</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
