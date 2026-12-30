import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, ShieldCheck, Star } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EMBERS = [
  { left: '12%', bottom: '8%', size: 4, dur: '4.6s', delay: '0s' },
  { left: '26%', bottom: '18%', size: 3, dur: '5.8s', delay: '1.2s' },
  { left: '74%', bottom: '10%', size: 4, dur: '5.1s', delay: '0.6s' },
  { left: '84%', bottom: '22%', size: 3, dur: '6.2s', delay: '2.1s' },
  { left: '48%', bottom: '4%', size: 3, dur: '4.9s', delay: '1.8s' },
  { left: '62%', bottom: '16%', size: 2.5, dur: '5.5s', delay: '2.8s' },
];

export default function HeroCharacterCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });
  const badgeShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 18,
  });
  const badgeShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 18,
  });

  const rectRef = useRef<DOMRect | null>(null);

  function updateRect() {
    if (containerRef.current) {
      rectRef.current = containerRef.current.getBoundingClientRect();
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    if (!rectRef.current) updateRect();
    const rect = rectRef.current;
    if (!rect) return;
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    rectRef.current = null;
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={containerRef}
      onPointerEnter={updateRect}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
      className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-6 select-none"
      style={{ perspective: 1100 }}
    >
      {/* Ambient pulsing crimson backdrop aura (pure radial-gradient, zero blur filter lag) */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.07, 1], opacity: [0.5, 0.72, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,_rgba(255,46,77,0.45)_0%,_rgba(170,12,34,0.18)_44%,_transparent_70%)] will-change-transform"
      />

      {/* Orbiting cyber ring 1 */}
      <div
        aria-hidden="true"
        className="animate-orbit pointer-events-none absolute h-[96%] w-[96%] rounded-full border border-[#ff2e4d]/25"
      >
        <span className="absolute top-1/2 -left-[5px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#ff2e4d] shadow-[0_0_14px_3px_rgba(255,46,77,0.85)]" />
      </div>

      {/* Orbiting cyber ring 2 (reverse dashed) */}
      <div
        aria-hidden="true"
        className="animate-orbit-reverse pointer-events-none absolute h-[108%] w-[108%] rounded-full border border-dashed border-[#ff6b7f]/20"
      >
        <span className="absolute -bottom-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff8597] shadow-[0_0_10px_2px_rgba(255,107,127,0.75)]" />
      </div>

      {/* Rising crimson ember particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="animate-ember absolute rounded-full bg-[#ff4d67]"
            style={
              {
                left: ember.left,
                bottom: ember.bottom,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                '--dur': ember.dur,
                '--delay': ember.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Main 3D tilted animated card */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="animate-float-slow relative w-[300px] will-change-transform sm:w-[340px]"
      >
        {/* Crimson framed portrait container */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] border-2 border-[#ff2e4d]/80 bg-[#c40f29] shadow-[0_24px_60px_-14px_rgba(255,46,77,0.62)]">
          {!imgFailed ? (
            <motion.img
              src={PROFILE.heroPortrait}
              alt="Animated hooded cybersecurity analyst illustration for Abdullah Ansar"
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => setImgFailed(true)}
              animate={{ scale: [1.03, 1.07, 1.03] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full object-cover object-top will-change-transform"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#ff1f40] via-[#8f0c1f] to-[#0a0405] p-6 text-center">
              <ShieldCheck className="h-20 w-20 text-white/90" />
              <p className="mt-4 font-display text-2xl font-bold text-white">{PROFILE.fullName}</p>
              <p className="mt-1 font-mono text-xs tracking-wider text-white/80">BLUE TEAM</p>
            </div>
          )}

          {/* Animated glowing pulse synced over the masked X-eyes region (pure radial gradient) */}
          <div
            aria-hidden="true"
            className="animate-eye-pulse pointer-events-none absolute top-[18%] left-[26%] h-[20%] w-[48%] rounded-full bg-[radial-gradient(circle,_rgba(255,46,77,0.48)_0%,_transparent_68%)] will-change-transform"
          />

          {/* Subtle diagonal glass sheen sweeping across the portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="animate-card-sheen h-full w-1/3 bg-gradient-to-r from-transparent via-white/14 to-transparent will-change-transform" />
          </div>

          {/* Measured dark scrim at bottom for nameplate contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/95 via-black/45 to-transparent"
          />

          {/* Corner cyber brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-white/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-white/60"
          />
        </div>

        {/* Tilted dark nameplate banner matching the video */}
        <motion.div
          animate={{ rotate: [-1.8, -0.8, -1.8] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transform: 'translateZ(36px)' }}
          className="relative -mt-14 mx-auto w-[96%] rounded-2xl border border-[#ff2e4d]/45 bg-[#0c0507]/96 px-5 py-3.5 shadow-[0_16px_34px_rgba(0,0,0,0.82)] will-change-transform"
        >
          <p className="font-display text-2xl font-extrabold tracking-tight text-white">
            {PROFILE.brandShort}{' '}
            <span className="text-[#ff2e4d]">{PROFILE.brandSuffix}</span>
          </p>
          <p className="mt-0.5 font-mono text-[10px] font-medium tracking-[0.2em] text-[#b89ca2] uppercase">
            {PROFILE.roleLine}
          </p>
        </motion.div>

        {/* Floating badge 1: Top right — 9 Certifications */}
        <motion.div
          style={{ x: badgeShiftX, y: badgeShiftY, transform: 'translateZ(48px)' }}
          className="absolute top-[18%] -right-4 sm:-right-12 will-change-transform"
        >
          <div className="animate-float-slow flex items-center gap-2 rounded-full border border-[#ff2e4d]/50 bg-[#12070a]/96 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.72)] whitespace-nowrap">
            <Award className="h-3.5 w-3.5 text-[#ff4d67]" />
            <span>9 Certifications</span>
          </div>
        </motion.div>

        {/* Floating badge 2: Middle right — SOC & Threat Intel */}
        <motion.div
          style={{ x: badgeShiftX, y: badgeShiftY, transform: 'translateZ(56px)' }}
          className="absolute top-[37%] -right-6 sm:-right-14 will-change-transform"
        >
          <div
            style={{ animationDelay: '-1.8s' }}
            className="animate-float-slow flex items-center gap-2 rounded-full border border-[#ff2e4d]/50 bg-[#12070a]/96 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.72)] whitespace-nowrap"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#ff4d67]" />
            <span>SOC &amp; Threat Intel</span>
          </div>
        </motion.div>

        {/* Floating badge 3: Middle left — Open to Internships */}
        <motion.div
          style={{ x: badgeShiftX, y: badgeShiftY, transform: 'translateZ(52px)' }}
          className="absolute top-[52%] -left-5 sm:-left-14 will-change-transform"
        >
          <div
            style={{ animationDelay: '-3.1s' }}
            className="animate-float-slow flex items-center gap-2 rounded-full border border-[#ff2e4d]/50 bg-[#12070a]/96 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.72)] whitespace-nowrap"
          >
            <Star className="h-3.5 w-3.5 fill-[#ff4d67] text-[#ff4d67]" />
            <span>Open to Internships</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
