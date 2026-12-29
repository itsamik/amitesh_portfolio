import { motion } from 'framer-motion';

interface SectionLabelProps {
  number: string;
  label: string;
  rightSlot?: React.ReactNode;
}

export function SectionLabel({ number, label, rightSlot }: SectionLabelProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <motion.span
          initial={{ opacity: 0.4, color: 'var(--color-faint)' }}
          whileInView={{ opacity: 1, color: 'var(--color-accent)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="font-mono text-xs font-medium tracking-[0.2em]"
        >
          {number}
        </motion.span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="block h-px w-14 origin-left bg-accent/70 md:w-20"
        />
        <span className="mono-label text-[0.68rem] text-subtle">{label}</span>
      </div>
      {rightSlot && <div>{rightSlot}</div>}
    </div>
  );
}
