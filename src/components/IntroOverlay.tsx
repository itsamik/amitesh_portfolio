import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroOverlayProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroOverlay({ visible, onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<'orbit' | 'reveal'>('orbit');

  useEffect(() => {
    if (!visible) return;
    setPhase('orbit');
    document.body.classList.add('intro-locked');

    const t1 = window.setTimeout(() => setPhase('reveal'), 1550);
    const t2 = window.setTimeout(() => {
      document.body.classList.remove('intro-locked');
      onComplete();
    }, 2400);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        document.body.classList.remove('intro-locked');
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('intro-locked');
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0b0c0a] text-[#f4f1ea]"
          role="dialog"
          aria-label="Intro sequence"
        >
          {/* Ambient warm olive corner glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 50% at 82% 18%, rgba(183, 214, 107, 0.16), transparent 62%), radial-gradient(48% 45% at 20% 84%, rgba(142, 168, 75, 0.1), transparent 65%)',
            }}
          />

          {/* Orbital concentric ring geometry */}
          <div className="relative flex h-64 w-64 items-center justify-center md:h-80 md:w-80">
            <svg viewBox="0 0 320 320" className="h-full w-full overflow-visible">
              <defs>
                <filter id="introGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <motion.circle
                cx="160"
                cy="160"
                r="128"
                fill="none"
                stroke="#282c23"
                strokeWidth="1"
                strokeDasharray="4 6"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                }}
              />

              <motion.circle
                cx="160"
                cy="160"
                r="98"
                fill="none"
                stroke="#b7d66b"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.circle
                cx="160"
                cy="160"
                r="68"
                fill="none"
                stroke="#b7d66b"
                strokeWidth="1.6"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Orbiting luminous node */}
              <motion.g
                initial={{ rotate: -90 }}
                animate={{ rotate: 270 }}
                transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '160px 160px' }}
              >
                <circle cx="160" cy="62" r="4.5" fill="#d1ea8f" filter="url(#introGlow)" />
              </motion.g>
            </svg>

            {/* Central AK monogram */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: phase === 'reveal' ? 1.06 : 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-display text-3xl font-semibold tracking-[0.14em] text-[#f4f1ea] md:text-4xl">
                AK
              </span>
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mono-label mt-2 text-[0.6rem] text-[#b7d66b]"
              >
                AMITESH KUMAR
              </motion.span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mono-label mt-6 text-[0.6rem] text-[#a8a69d]"
          >
            FOUNDER&apos;S OFFICE · STRATEGY · GROWTH
          </motion.p>

          <button
            type="button"
            onClick={() => {
              document.body.classList.remove('intro-locked');
              onComplete();
            }}
            data-cursor="interactive"
            className="mono-label absolute bottom-10 border border-[#393f32] px-5 py-2.5 text-[0.62rem] text-[#a8a69d] transition-colors hover:border-[#b7d66b] hover:text-[#f4f1ea]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
