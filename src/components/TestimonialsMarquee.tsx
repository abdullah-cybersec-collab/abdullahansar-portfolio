import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../data/portfolioData';

function getInitial(name: string) {
  return name.trim().charAt(0).toUpperCase();
}

export default function TestimonialsMarquee() {
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      aria-label="What people say"
      className="scroll-mt-24 -mx-6 px-0 py-4 sm:mx-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-6 sm:px-0"
      >
        {/* Top eyebrow bar matching the reference video */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-3 min-w-[240px]">
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#5a2430] sm:block" />
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#ff6b7f] uppercase whitespace-nowrap">
              <span>What People Say</span>
              <span aria-hidden="true" className="inline-flex items-center gap-0.5 text-[#f59e0b]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-2.5 w-2.5 fill-current" />
                ))}
              </span>
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#5a2430] to-transparent" />
          </div>

          <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#8f7178] uppercase whitespace-nowrap">
            Sample Quotes
          </span>
        </div>
      </motion.div>

      {/* Smooth infinite horizontal marquee that pauses cleanly on hover */}
      <div className="testimonials-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        <div className="animate-testimonials flex w-max items-stretch gap-5 py-2 pr-5">
          {track.map((item, idx) => {
            const isDuplicate = idx >= TESTIMONIALS.length;
            return (
              <article
                key={`${item.name}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="group w-[300px] shrink-0 rounded-2xl border border-[#3a1920] bg-[#120709] p-5 transition-colors duration-200 hover:border-[#ff2e4d]/65 sm:w-[340px]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff2e4d]/40 bg-[#ff2e4d]/14 font-display text-sm font-extrabold text-[#ff4d67] transition-transform duration-200 group-hover:scale-105">
                    {getInitial(item.name)}
                  </span>

                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#b89ca2]">
                      <span aria-hidden="true" className="inline-flex items-center gap-0.5 text-[#f59e0b]">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="h-2.5 w-2.5 fill-current" />
                        ))}
                      </span>
                      <span>·</span>
                      <span className="truncate">{item.role}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[#e6d6da]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
