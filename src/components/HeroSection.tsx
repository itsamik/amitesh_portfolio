import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_SPECS } from '../data/portfolioData';
import { ParticleField } from './ParticleField';

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [specsOpen, setSpecsOpen] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const nameX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const nameY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const marqueeShiftX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 flex min-h-dvh flex-col items-center justify-between overflow-x-clip px-6 pb-10 pt-28 md:px-10 md:pt-32"
    >
      {/* Organic converging particle formation — subtle backdrop behind name & portrait */}
      <ParticleField active={introDone} />

      {/* Monumental Repeated Horizontal Background Typography */}
      <motion.div
        aria-hidden="true"
        style={{ x: marqueeShiftX }}
        className="pointer-events-none absolute inset-x-0 top-[24%] z-0 flex flex-col gap-3 select-none overflow-hidden opacity-[0.045] md:top-[22%]"
      >
        <div className="hero-marquee-track font-display text-[17vw] font-bold leading-none tracking-tight text-fg md:text-[13vw]">
          <span className="pr-12">AMITESH KUMAR ·</span>
          <span className="pr-12">AMITESH KUMAR ·</span>
          <span className="pr-12">AMITESH KUMAR ·</span>
          <span className="pr-12">AMITESH KUMAR ·</span>
        </div>
        <div
          className="hero-marquee-track hero-marquee-track--reverse font-display text-[17vw] font-bold leading-none tracking-tight md:text-[13vw]"
          style={{
            WebkitTextStroke: '1px var(--color-fg)',
            color: 'transparent',
          }}
        >
          <span className="pr-12">STRATEGY · GROWTH · OPS ·</span>
          <span className="pr-12">STRATEGY · GROWTH · OPS ·</span>
          <span className="pr-12">STRATEGY · GROWTH · OPS ·</span>
          <span className="pr-12">STRATEGY · GROWTH · OPS ·</span>
        </div>
      </motion.div>

      {/* Top Hero Copy */}
      <div className="relative z-20 flex w-full max-w-6xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mono-label mb-5 text-[0.65rem] text-subtle md:mb-6 md:text-[0.7rem]"
        >
          FOUNDER&apos;S OFFICE · STRATEGY · GROWTH
        </motion.p>

        {/* Monumental Luminous Sign Name */}
        <motion.h1
          style={{ x: nameX, y: nameY }}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={
            introDone
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.98 }
          }
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="sign-stack display-xl uppercase tracking-[0.01em]"
        >
          <span className="sign-core">AMITESH KUMAR.</span>
          <span className="sign-bloom-near" aria-hidden="true">
            AMITESH KUMAR.
          </span>
          <span className="sign-bloom-far" aria-hidden="true">
            AMITESH KUMAR.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl text-lg font-light tracking-[-0.01em] text-fg/92 sm:text-2xl md:mt-6 md:text-[1.75rem]"
        >
          Turning ideas into action, and{' '}
          <span className="font-normal text-accent underline decoration-accent/70 decoration-2 underline-offset-[6px]">
            problems into possibilities.
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-xl text-sm text-subtle md:text-[0.95rem]"
        >
          Business thinking. Entrepreneurial curiosity. Hands-on execution.
        </motion.p>
      </div>

      {/* Centerpiece Cutout Portrait + Radial Human Specs Toggle */}
      <div className="relative z-20 mt-4 flex w-full max-w-5xl flex-col items-center justify-end md:mt-2">
        <div className="relative flex w-full items-end justify-center">
          {/* Ambient radial halo behind real cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl md:h-80 md:w-80"
            style={{
              background:
                'radial-gradient(circle, color-mix(in srgb, var(--color-accent) 26%, transparent) 0%, transparent 72%)',
            }}
          />

          {/* Subtle orbital geometry behind portrait */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="pointer-events-none absolute bottom-4 left-1/2 h-[300px] w-[300px] -translate-x-1/2 md:h-[380px] md:w-[380px]"
          >
            <circle
              cx="210"
              cy="210"
              r="186"
              fill="none"
              stroke="var(--color-line-strong)"
              strokeOpacity="0.45"
              strokeDasharray="3 7"
            />
            <circle
              cx="210"
              cy="210"
              r="142"
              fill="none"
              stroke="var(--color-accent)"
              strokeOpacity={specsOpen ? '0.45' : '0.16'}
              className="transition-all duration-500"
            />
          </svg>

          {/* Desktop Radial Human Specs Callouts (inspired by reference Hero) */}
          <AnimatePresence>
            {specsOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute inset-0 z-30 hidden lg:block"
              >
                {HERO_SPECS.map((spec, idx) => {
                  const rad = (spec.angle * Math.PI) / 180;
                  const rx = Math.cos(rad) * 320 * spec.radius;
                  const ry = Math.sin(rad) * 155 * spec.radius;
                  const isLeft = Math.cos(rad) < 0;
                  return (
                    <motion.div
                      key={spec.label}
                      initial={{ opacity: 0, scale: 0.9, x: 0, y: 0 }}
                      animate={{ opacity: 1, scale: 1, x: rx, y: ry }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{
                        delay: idx * 0.035,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        left: '50%',
                        top: '46%',
                      }}
                      className={`absolute -translate-y-1/2 whitespace-nowrap ${
                        isLeft ? '-translate-x-full text-right' : 'text-left'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 ${
                          isLeft ? 'flex-row-reverse' : 'flex-row'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
                        <span className="block h-px w-6 bg-accent/55" />
                        <div>
                          <div className="font-mono text-[0.62rem] font-medium tracking-[0.16em] text-fg">
                            {spec.label}
                          </div>
                          <div className="font-mono text-[0.56rem] tracking-[0.06em] text-subtle">
                            {spec.sub}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Real Cutout Portrait Photograph — unmodified likeness */}
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            initial={{ opacity: 0, y: 26 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto w-[235px] sm:w-[275px] md:w-[305px] lg:w-[325px]"
          >
            <picture>
              <source srcSet={`${import.meta.env.BASE_URL}assets/amitesh-portrait.webp`} type="image/webp" />
              <img
                src={`${import.meta.env.BASE_URL}assets/amitesh-portrait.png`}
                alt="Amitesh Kumar portrait"
                width={577}
                height={941}
                loading="eager"
                decoding="async"
                className="block h-auto w-full select-none object-contain"
                style={{
                  filter:
                    'drop-shadow(0 26px 40px rgba(0,0,0,0.45)) contrast(1.03) saturate(0.98)',
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
                }}
              />
            </picture>
          </motion.div>
        </div>

        {/* Toggle Button — echoes reference "• HUMAN SPECS" */}
        <motion.button
          type="button"
          onClick={() => setSpecsOpen((v) => !v)}
          data-cursor="interactive"
          initial={{ opacity: 0, y: 10 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className={`mono-label relative z-30 -mt-3 flex items-center gap-2.5 border px-5 py-2.5 text-[0.62rem] backdrop-blur-md transition-all ${
            specsOpen
              ? 'border-accent bg-accent/15 text-accent'
              : 'border-line-strong bg-panel/85 text-subtle hover:border-accent hover:text-fg'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              specsOpen ? 'bg-accent' : 'bg-faint'
            }`}
          />
          {specsOpen ? 'HIDE SPECS' : 'HUMAN SPECS'}
        </motion.button>

        {/* Mobile/Tablet expandable specs strip */}
        <AnimatePresence>
          {specsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 grid w-full max-w-2xl grid-cols-2 gap-2 overflow-hidden sm:grid-cols-3 lg:hidden"
            >
              {HERO_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="border border-line bg-panel/85 px-3 py-2.5 text-left"
                >
                  <div className="font-mono text-[0.58rem] tracking-[0.14em] text-accent">
                    {spec.label}
                  </div>
                  <div className="mt-0.5 text-[0.72rem] text-subtle">{spec.sub}</div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Meta & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="relative z-20 mt-6 flex w-full max-w-5xl flex-col items-center gap-3 border-t border-line/50 pt-5 text-center sm:flex-row sm:justify-between sm:text-left"
      >
        <p className="mono-label text-[0.58rem] text-faint">
          BASED IN INDIA · PGP AT MASTERS&apos; UNION · OPEN TO MEANINGFUL CONVERSATIONS
        </p>

        <button
          type="button"
          onClick={scrollToWork}
          data-cursor="interactive"
          className="mono-label flex items-center gap-2 text-[0.6rem] text-subtle transition-colors hover:text-accent"
        >
          <span>SCROLL</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
