import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cloud,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Menu,
  MessageSquare,
  RotateCcw,
  Shield,
  ShieldCheck,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import {
  ABOUT_CARDS,
  ACHIEVEMENTS,
  CERTIFICATES,
  DEMO_LOG_LINES,
  EDUCATION,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificateItem,
} from './data/portfolioData';
import HeroCharacterCard from './components/HeroCharacterCard';
import InteractiveCard from './components/InteractiveCard';
import MarqueeBands from './components/MarqueeBands';
import SectionHeading from './components/SectionHeading';
import CvModal from './components/CvModal';
import CertificateModal from './components/CertificateModal';
import ContactSection from './components/ContactSection';
import CyberCursorNetwork from './components/CyberCursorNetwork';
import TestimonialsMarquee from './components/TestimonialsMarquee';
import { downloadThemedCvPdf } from './utils/generateCvPdf';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certs', label: 'Certs' },
  { id: 'education', label: 'Education' },
];

const TAGLINE = 'defending networks, hunting threats.';

function TypingTagline() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(TAGLINE.length);
      return;
    }
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setCount(idx);
      if (idx >= TAGLINE.length) window.clearInterval(timer);
    }, 48);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-base font-medium text-[#ff6b7f] sm:text-lg">
      <span className="text-[#ff2e4d]">&gt;</span> {TAGLINE.slice(0, count)}
      <span aria-hidden="true" className="animate-caret ml-0.5 inline-block h-4 w-2 bg-[#ff2e4d] align-middle" />
    </span>
  );
}

function CountUpNumber({ value }: { value: string }) {
  const numeric = Number.parseInt(value.replace(/[^0-9]/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (Number.isNaN(numeric)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(numeric);
      return;
    }

    const startVal = numeric >= 1000 ? numeric - 120 : 0;
    const duration = numeric >= 1000 ? 1100 : 900;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(startVal + (numeric - startVal) * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, numeric]);

  if (Number.isNaN(numeric)) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function LiveSocLog() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLineIdx(DEMO_LOG_LINES.length);
      setCharIdx(0);
      return;
    }

    const current = DEMO_LOG_LINES[lineIdx];
    if (!current) {
      const resetTimer = window.setTimeout(() => {
        setLineIdx(0);
        setCharIdx(0);
      }, 3200);
      return () => window.clearTimeout(resetTimer);
    }

    if (charIdx < current.text.length) {
      const typeTimer = window.setTimeout(() => setCharIdx((c) => c + 1), 24);
      return () => window.clearTimeout(typeTimer);
    }

    const nextTimer = window.setTimeout(() => {
      setLineIdx((l) => l + 1);
      setCharIdx(0);
    }, 520);
    return () => window.clearTimeout(nextTimer);
  }, [lineIdx, charIdx, runKey]);

  function handleReplay() {
    setLineIdx(0);
    setCharIdx(0);
    setRunKey((k) => k + 1);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group mt-8 w-full max-w-xl overflow-hidden rounded-xl border border-[#3a1920] bg-[#0d0507]/90 backdrop-blur-sm transition-colors duration-300 hover:border-[#ff2e4d]/55 hover:shadow-[0_14px_38px_-14px_rgba(255,46,77,0.38)]"
    >
      <div className="flex items-center justify-between border-b border-[#3a1920]/80 px-4 py-2 font-mono text-[11px] text-[#b89ca2]">
        <span className="inline-flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#ff4d67]" />
          <span>soc_alert_demo.log</span>
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[#ff6b7f]">interactive demo</span>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay SOC alert log demo"
            title="Replay sequence"
            className="inline-flex items-center gap-1 rounded-md border border-[#3a1920] bg-[#16080c] px-2 py-0.5 text-[10px] font-medium text-[#e6d6da] transition-all hover:border-[#ff2e4d] hover:text-white active:scale-95"
          >
            <RotateCcw className="h-2.5 w-2.5 transition-transform duration-300 group-hover:-rotate-45" />
            <span>Replay</span>
          </button>
        </div>
      </div>
      <div className="h-[136px] space-y-1.5 overflow-hidden px-4 py-3 font-mono text-xs leading-relaxed">
        {DEMO_LOG_LINES.slice(0, lineIdx).map((row, idx) => (
          <motion.p
            key={`${runKey}-${idx}`}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22 }}
            className="truncate"
          >
            <span className="font-semibold text-[#ff2e4d]">[{row.level}]</span>{' '}
            <span className="text-[#d6c2c7]">{row.text}</span>
          </motion.p>
        ))}
        {DEMO_LOG_LINES[lineIdx] && (
          <p className="truncate">
            <span className="font-semibold text-[#ff2e4d]">
              [{DEMO_LOG_LINES[lineIdx].level}]
            </span>{' '}
            <span className="text-white">
              {DEMO_LOG_LINES[lineIdx].text.slice(0, charIdx)}
            </span>
            <span
              aria-hidden="true"
              className="animate-caret ml-0.5 inline-block h-3 w-1.5 bg-[#ff2e4d] align-middle"
            />
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<'all' | 'defense' | 'offense' | 'engineering'>('all');
  const [certFilter, setCertFilter] = useState<'All' | 'IBM' | 'Cisco' | 'Microsoft' | 'Other'>('All');
  const [activeSection, setActiveSection] = useState<string>('about');
  const [showBackTop, setShowBackTop] = useState(false);
  const [cvToast, setCvToast] = useState(false);

  const educationRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], [0, -140]);

  const { scrollYProgress: eduProgress } = useScroll({
    target: educationRef,
    offset: ['start 0.78', 'end 0.55'],
  });
  const eduScaleY = useSpring(eduProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    let lastShow = window.scrollY > 560;
    setShowBackTop(lastShow);
    const onScroll = () => {
      const nextShow = window.scrollY > 560;
      if (nextShow !== lastShow) {
        lastShow = nextShow;
        setShowBackTop(nextShow);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  function handleDownloadCv() {
    downloadThemedCvPdf();
    setCvToast(true);
    window.setTimeout(() => setCvToast(false), 2600);
  }

  function handleSayHello() {
    const input = document.getElementById('contact-name') as HTMLInputElement | null;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        input.focus({ preventScroll: true });
      }, 520);
      return;
    }
    const contact = document.getElementById('contact');
    contact?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const filteredSkills =
    skillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === skillFilter);

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const aboutIcons = [GraduationCap, Shield, Cloud];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Custom crimson constellation cursor & network */}
      <CyberCursorNetwork />

      {/* Ambient scroll-linked crimson parallax orbs (pure radial-gradient, zero blur filter lag) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          style={{ y: orbOneY }}
          className="absolute -top-32 right-[-12%] h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,_rgba(255,46,77,0.14)_0%,_transparent_68%)] will-change-transform"
        />
        <motion.div
          style={{ y: orbTwoY }}
          className="absolute top-[28%] left-[-14%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,_rgba(155,15,38,0.16)_0%,_transparent_68%)] will-change-transform"
        />
        <motion.div
          style={{ y: orbThreeY }}
          className="absolute right-[6%] bottom-[0%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(255,46,77,0.11)_0%,_transparent_68%)] will-change-transform"
        />
      </div>

      {/* Scroll progress indicator bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-[#ff2e4d] via-[#ff6b7f] to-[#ff2e4d]"
      />

      {/* Sticky 3-Zone Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#3a1920]/80 bg-[#070304]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Abdullah <span className="text-[#ff2e4d]">Sec</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#b89ca2]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
                  activeSection === link.id ? 'text-white' : ''
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#ff2e4d]"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSayHello}
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#ff2e4d] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_22px_rgba(255,46,77,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#ff435f] whitespace-nowrap shrink-0"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Say Hello</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#3a1920] bg-[#120709] text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#3a1920] bg-[#0e0608] md:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#e6d6da] hover:bg-[#1a0a0e] hover:text-[#ff6b7f]"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.setTimeout(handleSayHello, 160);
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff2e4d] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Say Hello</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative flex min-h-[92svh] items-center overflow-hidden pt-24 pb-12"
      >
        <div
          aria-hidden="true"
          className="cyber-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#ff2e4d]/14 to-transparent"
        />

        <div className="relative mx-auto w-full max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_1fr] lg:gap-10">
            {/* Left column: Typography + Actions + Live SOC Console */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#ff6b7f] uppercase">
                Cybersecurity Student · Islamabad · Open to Internships
              </p>

              <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance] sm:text-6xl xl:text-[4.25rem]">
                Hi, I&apos;m{' '}
                <span className="text-gradient-crimson animate-gradient-text">{PROFILE.fullName}</span>
              </h1>

              <div className="mt-5 min-h-[28px]">
                <TypingTagline />
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b89ca2]">
                {PROFILE.heroBio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCvOpen(true)}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#ff2e4d] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_34px_rgba(255,46,77,0.42)] transition-colors hover:bg-[#ff435f] whitespace-nowrap"
                >
                  <Eye className="h-4 w-4" />
                  <span>View CV</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadCv}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#ff2e4d]/50 bg-[#14080b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#ff2e4d] hover:bg-[#1f0b10] whitespace-nowrap"
                >
                  <Download className="h-4 w-4 text-[#ff4d67]" />
                  <span>{cvToast ? 'Downloaded!' : 'Download CV'}</span>
                </motion.button>

                <a
                  href="#certs"
                  className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#e6d6da] transition-colors hover:text-[#ff6b7f] whitespace-nowrap"
                >
                  <span>Certifications</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <LiveSocLog />
            </motion.div>

            {/* Right column: Animated hooded character card matching the video */}
            <div className="flex items-center justify-center">
              <HeroCharacterCard />
            </div>
          </div>

          {/* Full-width metrics strip below hero split */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 grid grid-cols-2 gap-4 border-t border-[#3a1920] pt-8 sm:grid-cols-4 sm:gap-6"
          >
            {HERO_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group space-y-1 rounded-xl p-2 transition-colors hover:bg-[#16080c]/60"
              >
                <p className="font-display text-3xl font-extrabold text-white tabular-nums transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                  <CountUpNumber value={metric.value} />
                </p>
                <p className="text-sm font-semibold text-[#ff6b7f]">{metric.label}</p>
                <p className="text-xs text-[#b89ca2]">{metric.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dual Angled Marquee Bands */}
      <MarqueeBands />

      {/* Main Content Sections */}
      <main className="mx-auto max-w-6xl space-y-28 px-6 py-20 sm:space-y-32">
        {/* About Section */}
        <section id="about" className="scroll-mt-24">
          <SectionHeading
            kicker="About Me"
            title="Who I am"
            subtitle="Driven by curiosity for how attacks unfold and how disciplined engineering stops them."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {ABOUT_CARDS.map((card, idx) => {
              const Icon = aboutIcons[idx] ?? Shield;
              return (
                <InteractiveCard key={card.id} delay={idx * 0.08} className="group p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ff2e4d]/40 bg-[#ff2e4d]/10 text-[#ff4d67] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#ff6b7f] uppercase">
                    {card.kicker}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b89ca2]">
                    {card.description}
                  </p>
                </InteractiveCard>
              );
            })}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Core Competencies"
              title="Security & engineering toolkit"
              subtitle="Built through Air University coursework, hands-on labs, and industry certifications."
              className="mb-0"
            />

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#3a1920] bg-[#120709] p-1">
              {[
                { key: 'all', label: 'All' },
                { key: 'defense', label: 'Blue Team' },
                { key: 'offense', label: 'Ethical Hacking' },
                { key: 'engineering', label: 'Code & Cloud' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSkillFilter(tab.key as 'all' | 'defense' | 'offense' | 'engineering')
                  }
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    skillFilter === tab.key
                      ? 'text-white'
                      : 'text-[#b89ca2] hover:text-white'
                  }`}
                >
                  {skillFilter === tab.key && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#ff2e4d] shadow-[0_6px_18px_rgba(255,46,77,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((group) => (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <InteractiveCard className="group p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#ff4d67] transition-transform duration-300 group-hover:translate-x-0.5">
                        {group.code}
                      </span>
                      <span className="text-[11px] font-medium text-[#b89ca2]">
                        {group.skills.length} skills
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#b89ca2]">
                      {group.summary}
                    </p>
                    <p className="mt-5 border-t border-[#3a1920]/70 pt-4 font-mono text-xs leading-relaxed text-[#e6d6da]">
                      {group.skills.join(' · ')}
                    </p>
                  </InteractiveCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24">
          <SectionHeading
            kicker="Selected Work"
            title="Featured security projects"
            subtitle="Practical web tools and log-correlation labs built to sharpen defensive workflows."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <InteractiveCard key={project.id} delay={idx * 0.12} className="flex flex-col">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-[#3a1920] bg-[#16080c]"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview visual`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#ff6b7f]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120709] via-transparent to-transparent opacity-80"
                  />
                </a>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b89ca2]">
                    <span className="font-medium text-[#ff6b7f]">{project.subtitle}</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b89ca2]">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#e6d6da]">
                    {project.highlights.map((bullet, i) => (
                      <li key={i} className="flex gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d67]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#3a1920]/70 pt-4">
                      <p className="font-mono text-[11px] text-[#b89ca2]">
                        {project.stack.join(' · ')}
                      </p>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff2e4d] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#ff435f] whitespace-nowrap"
                      >
                        <span>Open Live Site</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certs" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Credentials"
              title="Cybersecurity certifications"
              subtitle="Click View Certificate on any card to open the official credential directly."
              className="mb-0"
            />

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#3a1920] bg-[#120709] p-1">
              {(['All', 'IBM', 'Cisco', 'Microsoft', 'Other'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCertFilter(cat)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    certFilter === cat
                      ? 'text-white'
                      : 'text-[#b89ca2] hover:text-white'
                  }`}
                >
                  {certFilter === cat && (
                    <motion.span
                      layoutId="activeCertTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#ff2e4d] shadow-[0_6px_18px_rgba(255,46,77,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert) => (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <InteractiveCard className="group flex flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6b7f] uppercase">
                        {cert.org}
                      </p>
                      <span className="shrink-0 font-mono text-[11px] text-[#b89ca2] tabular-nums">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#b89ca2]">
                      {cert.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center gap-2 border-t border-[#3a1920]/70 pt-4">
                        {cert.url ? (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#ff2e4d] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(255,46,77,0.28)] transition-all hover:bg-[#ff435f] whitespace-nowrap"
                          >
                            <span>View Certificate</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#ff2e4d]/18 px-4 py-2.5 text-xs font-bold text-[#ff8597] transition-colors hover:bg-[#ff2e4d] hover:text-white whitespace-nowrap"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          aria-label={`Preview details for ${cert.title}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a1920] bg-[#1a0a0e] text-[#e6d6da] transition-colors hover:border-[#ff2e4d] hover:text-[#ff4d67]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </InteractiveCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-24">
          <SectionHeading
            kicker="Academic Journey"
            title="Education timeline"
            subtitle="From foundational computer science to specialized cybersecurity studies at Air University."
          />

          <div ref={educationRef} className="relative space-y-6">
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-[#3a1920] md:left-[15px]"
            />
            {/* Scroll-filled glowing crimson progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: eduScaleY, transformOrigin: '50% 0%' }}
              className="pointer-events-none absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-gradient-to-b from-[#ff2e4d] via-[#ff6b7f] to-[#ff2e4d] shadow-[0_0_12px_rgba(255,46,77,0.75)] md:left-[15px]"
            />
            {EDUCATION.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-10 md:pl-14"
              >
                <span
                  className={`absolute top-6 left-[3px] h-[18px] w-[18px] rounded-full border-2 border-[#ff2e4d] md:left-[7px] ${
                    item.current
                      ? 'animate-pulse-ring bg-[#ff2e4d] shadow-[0_0_20px_rgba(255,46,77,0.9)]'
                      : 'bg-[#070304]'
                  }`}
                />
                <InteractiveCard className="p-6 sm:p-7" tilt={false}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-semibold text-[#ff6b7f] tabular-nums">
                      {item.years}
                      {item.current ? ' · Currently Enrolled' : ''}
                    </p>
                    <p className="text-xs text-[#b89ca2]">{item.location}</p>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#e6d6da]">
                    {item.institution}
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#b89ca2]">
                    {item.description}
                  </p>
                  {item.coursework && (
                    <p className="mt-4 border-t border-[#3a1920]/70 pt-3 font-mono text-xs text-[#e6d6da]">
                      {item.coursework.join(' · ')}
                    </p>
                  )}
                </InteractiveCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="scroll-mt-24">
          <SectionHeading
            kicker="Recognition"
            title="Challenges & workshops"
            subtitle="Active engagement with national cybersecurity communities and industry mentors."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {ACHIEVEMENTS.map((ach, idx) => (
              <InteractiveCard key={ach.title} delay={idx * 0.08} className="group p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff2e4d]/40 bg-[#ff2e4d]/10 text-[#ff4d67] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Trophy className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6b7f] uppercase">
                  {ach.org}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                  {ach.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b89ca2]">
                  {ach.description}
                </p>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* Testimonials Marquee Section */}
        <TestimonialsMarquee />

        {/* Themed CV Section */}
        <section id="cv" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[#ff2e4d]/40 bg-gradient-to-br from-[#1b080d] via-[#110609] to-[#0a0405] p-7 shadow-[0_26px_70px_-20px_rgba(255,46,77,0.35)] sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(255,46,77,0.24)_0%,_transparent_68%)]"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.25fr_0.9fr]">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#ff6b7f] uppercase">
                  Curriculum Vitae
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Themed one-page CV ready to view &amp; download
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#b89ca2] sm:text-base">
                  Styled to match this portfolio in Crimson &amp; Obsidian. View it interactively inside the browser or download a crisp vector PDF immediately with zero broken links.
                </p>

                <div className="mt-7 flex flex-wrap gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCvOpen(true)}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#ff2e4d] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(255,46,77,0.4)] transition-colors hover:bg-[#ff435f] whitespace-nowrap"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View CV</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadCv}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#ff2e4d]/50 bg-[#14080b] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#ff2e4d] whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 text-[#ff4d67]" />
                    <span>{cvToast ? 'PDF Downloaded!' : 'Download CV'}</span>
                  </motion.button>
                </div>
              </div>

              {/* Miniature matching CV visual card */}
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="animate-float-slow group relative mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-[#ff2e4d]/45 bg-[#0e0608] text-left transition-all duration-300 hover:border-[#ff2e4d] hover:shadow-[0_24px_56px_-14px_rgba(255,46,77,0.55)]"
              >
                <div className="border-b-2 border-[#ff2e4d] bg-[#19080c] px-5 py-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-lg font-extrabold text-white">
                      {PROFILE.fullName}
                    </p>
                    <ShieldCheck className="h-4 w-4 text-[#ff4d67]" />
                  </div>
                  <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-[#ff6b7f] uppercase">
                    SOC · Threat Intelligence
                  </p>
                </div>
                <div className="space-y-3 p-5 text-[10px]">
                  <div>
                    <p className="font-mono text-[9px] font-bold text-[#ff6b7f] uppercase">
                      Education
                    </p>
                    <p className="mt-0.5 font-semibold text-white">
                      BS Cybersecurity · Air University
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold text-[#ff6b7f] uppercase">
                      Certifications
                    </p>
                    <p className="mt-0.5 text-[#e6d6da]">
                      IBM · Cisco · Microsoft · AWS · TATA
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold text-[#ff6b7f] uppercase">
                      Projects
                    </p>
                    <p className="mt-0.5 text-[#e6d6da]">
                      CyberShield 360 · Endpoint Threat Hunter
                    </p>
                  </div>
                  <p className="pt-2 font-mono text-[10px] font-semibold text-[#ff4d67] group-hover:underline">
                    Click to open interactive CV →
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3a1920] bg-[#0a0406]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-[#b89ca2]">
          <p className="font-mono">
            © 2026 {PROFILE.fullName} · <span className="text-[#ff4d67]">Islamabad, Pakistan</span>
          </p>
          <div className="flex items-center gap-5">
            <a href="#top" className="transition-colors hover:text-white">
              Top
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="transition-colors hover:text-[#ff6b7f]"
            >
              View CV
            </button>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff2e4d]/50 bg-[#14080b]/95 text-white shadow-[0_10px_28px_rgba(255,46,77,0.35)] backdrop-blur-md transition-colors hover:bg-[#ff2e4d]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
}
