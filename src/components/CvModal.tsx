import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, ShieldCheck, X } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES, EDUCATION, PROFILE, PROJECTS } from '../data/portfolioData';
import { downloadThemedCvPdf } from '../utils/generateCvPdf';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CvModal({ open, onClose }: CvModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  function handleDownload() {
    downloadThemedCvPdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Abdullah Ansar Curriculum Vitae"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#ff2e4d]/40 bg-[#0b0506] shadow-[0_32px_100px_-16px_rgba(255,46,77,0.5)]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#3a1920] bg-[#120709] px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate font-display text-lg font-bold text-white">
                  {PROFILE.fullName} — Curriculum Vitae
                </h2>
                <p className="font-mono text-[11px] text-[#b89ca2]">
                  Crimson Obsidian Edition · One-page Cybersecurity CV
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV viewer"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a1920] bg-[#1a0a0e] text-[#f8eff1] transition-colors hover:border-[#ff2e4d] hover:text-[#ff4d67]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body — Themed CV Only */}
            <div className="min-h-0 flex-1 overflow-y-auto bg-[#080304] p-4 sm:p-7">
              <article className="mx-auto max-w-[820px] overflow-hidden rounded-xl border border-[#3a1920] bg-[#0e0608] text-[#f8eff1] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                {/* Themed CV Header */}
                <header className="relative border-b-2 border-[#ff2e4d] bg-[#16080c] px-6 py-7 sm:px-9">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#ff2e4d]"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl font-extrabold tracking-tight text-white">
                        {PROFILE.fullName}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-semibold tracking-[0.14em] text-[#ff6b7f] uppercase">
                        Cybersecurity Student · SOC &amp; Threat Intelligence
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-lg border border-[#ff2e4d]/50 bg-[#ff2e4d]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#ff6b7f]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>BLUE TEAM</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#b89ca2]">
                    <span>{PROFILE.location}</span>
                    <span aria-hidden="true" className="text-[#ff2e4d]">
                      ·
                    </span>
                    <a href={`mailto:${PROFILE.email}`} className="hover:text-white">
                      {PROFILE.email}
                    </a>
                    <span aria-hidden="true" className="text-[#ff2e4d]">
                      ·
                    </span>
                    <span>{PROFILE.universityEmail}</span>
                    <span aria-hidden="true" className="text-[#ff2e4d]">
                      ·
                    </span>
                    <span className="tabular-nums">{PROFILE.phone}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#ff8597]">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {PROFILE.linkedinHandle}
                    </a>
                    <span aria-hidden="true" className="text-[#3a1920]">
                      ·
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {PROFILE.githubHandle}
                    </a>
                  </div>
                </header>

                {/* Themed CV Body */}
                <div className="space-y-6 px-6 py-7 sm:px-9">
                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Career Objective
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#e6d6da]">
                      {PROFILE.objective}
                    </p>
                  </section>

                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Education
                    </h4>
                    <div className="mt-3 space-y-3.5">
                      {EDUCATION.slice(0, 2).map((edu) => (
                        <div key={edu.title}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-bold text-white">
                              {edu.title} —{' '}
                              <span className="font-medium text-[#e6d6da]">
                                {edu.institution}
                              </span>
                            </p>
                            <p className="font-mono text-[11px] text-[#ff6b7f] tabular-nums">
                              {edu.location} · {edu.years}
                            </p>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#b89ca2]">
                            {edu.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Certifications ({CERTIFICATES.length})
                    </h4>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {CERTIFICATES.map((cert) => (
                        <div
                          key={cert.id}
                          className="flex items-start justify-between gap-2 rounded-lg border border-[#3a1920] bg-[#14080b] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white">
                              {cert.title}
                            </p>
                            <p className="text-[11px] text-[#b89ca2]">{cert.org}</p>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] text-[#ff6b7f] tabular-nums">
                            {cert.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Technical Skills
                    </h4>
                    <div className="mt-3 grid gap-3 rounded-xl border border-[#3a1920] bg-[#14080b] p-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-bold text-[#ff6b7f]">Cybersecurity</p>
                        <p className="mt-1 text-xs text-[#e6d6da]">
                          SOC Monitoring, Threat Hunting, CTI, MITRE ATT&amp;CK, IAM, Defensive Tactics
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#ff6b7f]">Programming</p>
                        <p className="mt-1 text-xs text-[#e6d6da]">
                          Python, C++, HTML, CSS, JavaScript
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#ff6b7f]">Security Tools</p>
                        <p className="mt-1 text-xs text-[#e6d6da]">
                          Kali Linux, WebSploit, Sysmon, Auditd, SIEM Integration
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#ff6b7f]">Cloud &amp; Platforms</p>
                        <p className="mt-1 text-xs text-[#e6d6da]">
                          Google Cloud, Azure, Microsoft 365 Defense, GitHub, VS Code
                        </p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Experience — Academic Projects
                    </h4>
                    <div className="mt-3 space-y-4">
                      {PROJECTS.map((project) => (
                        <div key={project.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-bold text-white">{project.title}</p>
                            <p className="font-mono text-[11px] text-[#ff6b7f] tabular-nums">
                              {project.period}
                            </p>
                          </div>
                          <p className="text-xs italic text-[#b89ca2]">{project.subtitle}</p>
                          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#e6d6da]">
                            {project.highlights.map((h, i) => (
                              <li key={i} className="flex gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff2e4d]"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="border-b border-[#ff2e4d]/60 pb-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#ff6b7f] uppercase">
                      Achievements &amp; Workshops
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#e6d6da]">
                      {ACHIEVEMENTS.map((ach) => (
                        <li key={ach.title} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff2e4d]"
                          />
                          <span>
                            <strong className="text-white">{ach.title}</strong> —{' '}
                            {ach.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </article>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#3a1920] bg-[#120709] px-5 py-3.5">
              <p className="hidden text-xs text-[#b89ca2] sm:block">
                Downloads an error-free, Crimson Obsidian themed PDF ready for sharing.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3a1920] bg-[#1a0a0e] px-4 py-2 text-xs font-semibold text-[#f8eff1] transition-colors hover:border-[#ff2e4d] hover:text-white whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-[#ff2e4d] px-5 py-2 text-xs font-bold text-white shadow-[0_10px_24px_rgba(255,46,77,0.38)] transition-all hover:bg-[#ff435f] active:scale-[0.98] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{downloaded ? 'PDF Downloaded!' : 'Download CV'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
