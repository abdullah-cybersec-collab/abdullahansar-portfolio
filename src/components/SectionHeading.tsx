import { motion } from 'framer-motion';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  className = '',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-10 max-w-2xl ${className}`}
    >
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#ff4d67] uppercase">
        {kicker}
      </p>
      <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#b89ca2]">{subtitle}</p>
      )}
    </motion.div>
  );
}
