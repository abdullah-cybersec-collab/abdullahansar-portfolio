import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolioData';
import { PROFILE } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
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
  }, [certificate, onClose]);

  const canEmbedIframe =
    certificate?.url && certificate.url.includes('hackerrank.com/certificates/iframe');

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#ff2e4d]/45 bg-[#120709] shadow-[0_32px_90px_-16px_rgba(255,46,77,0.45)]"
          >
            {/* Top crimson accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-[#ff2e4d] via-[#ff6b7f] to-[#9b0f26]" />

            <div className="flex items-start justify-between gap-4 border-b border-[#3a1920] px-6 py-5">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#ff6b7f] uppercase">
                  {certificate.org} · {certificate.credentialType}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {certificate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a1920] bg-[#1a0a0e] text-[#f8eff1] transition-colors hover:border-[#ff2e4d] hover:text-[#ff4d67]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {canEmbedIframe ? (
                <div className="overflow-hidden rounded-xl border border-[#3a1920] bg-white">
                  <iframe
                    src={certificate.url}
                    title={certificate.title}
                    className="h-[360px] w-full"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-xl border border-[#ff2e4d]/35 bg-gradient-to-br from-[#1d090e] via-[#120609] to-[#080304] p-7 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#ff2e4d]/25 blur-3xl"
                  />
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff2e4d]/50 bg-[#ff2e4d]/12 text-[#ff4d67] shadow-[0_0_32px_rgba(255,46,77,0.3)]">
                    <Award className="h-8 w-8" />
                  </div>
                  <p className="relative mt-4 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#ff6b7f] uppercase">
                    Certificate of Completion
                  </p>
                  <p className="relative mt-2 font-display text-2xl font-extrabold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="relative mt-1.5 text-sm text-[#e6d6da]">{certificate.title}</p>
                  <p className="relative mt-3 mx-auto max-w-md text-xs leading-relaxed text-[#b89ca2]">
                    {certificate.description}
                  </p>

                  <div className="relative mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-[#b89ca2]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#ff4d67]" />
                      {certificate.org}
                    </span>
                    <span aria-hidden="true" className="text-[#3a1920]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#ff4d67]" />
                      {certificate.date}
                    </span>
                    <span aria-hidden="true" className="text-[#3a1920]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#ff8597]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Recorded in CV
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#b89ca2]">
                  {certificate.url
                    ? 'Click below to open the official issuer verification page.'
                    : 'No public verification URL is attached yet — listed on the official CV.'}
                </p>

                {certificate.url ? (
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#ff2e4d] px-5 py-2.5 text-xs font-bold text-white shadow-[0_12px_28px_rgba(255,46,77,0.35)] transition-all hover:bg-[#ff435f] whitespace-nowrap"
                  >
                    <span>Open Official Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-[#3a1920] bg-[#1a0a0e] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#ff2e4d]"
                  >
                    Close Preview
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
