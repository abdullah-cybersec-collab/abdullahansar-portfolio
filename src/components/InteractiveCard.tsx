import { useRef } from 'react';
import { motion } from 'framer-motion';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}

export default function InteractiveCard({
  children,
  className = '',
  delay = 0,
  tilt = true,
}: InteractiveCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef(0);
  const latestPosRef = useRef<{ x: number; y: number } | null>(null);

  function handlePointerEnter() {
    if (ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return;
    if (!rectRef.current && ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
    latestPosRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = ref.current;
      const rect = rectRef.current;
      const pos = latestPosRef.current;
      if (!el || !rect || !pos) return;

      const x = pos.x - rect.left;
      const y = pos.y - rect.top;
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      if (tilt) {
        const rx = (0.5 - y / rect.height) * 5.5;
        const ry = (x / rect.width - 0.5) * 5.5;
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      }
    });
  }

  function handlePointerLeave() {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    rectRef.current = null;
    latestPosRef.current = null;
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--spot-x', '-999px');
    el.style.setProperty('--spot-y', '-999px');
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div
        ref={ref}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`spotlight-card h-full rounded-2xl border border-[#3a1920] ${className}`}
      >
        {children}
      </div>
    </motion.div>
  );
}
