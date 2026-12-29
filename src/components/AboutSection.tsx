import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ABOUT_CYCLE, ACHIEVEMENTS, CONTACT_INFO } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';

export function AboutSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="about"
      className="relative z-10 px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="04"
          label="ABOUT ME"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {CONTACT_INFO.hometown} → GURUGRAM
            </span>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          {/* Left: Authentic Editorial Bio */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="display-lg text-fg"
            >
              A builder, operator and a{' '}
              <span className="text-accent">curious learner.</span>
            </motion.h2>

            <div className="mt-8 space-y-4 text-sm leading-relaxed text-subtle md:text-[0.98rem]">
              <p className="text-fg/92">
                I&apos;m a B.Tech graduate from the University of Allahabad, currently pursuing
                my PGP at Masters&apos; Union.
              </p>
              <p>
                My journey has taken me across technology, startups, business operations and
                entrepreneurship.
              </p>
              <p>
                I&apos;ve always been curious about how businesses work, how people make
                decisions and how ideas can turn into something meaningful.
              </p>
              <p>
                I enjoy taking ambiguous problems, breaking them down and finding practical
                ways to solve them.
              </p>
              <p className="text-fg/88">
                I believe in learning by doing, taking ownership and continuously improving.
              </p>
            </div>

            {/* Handwritten-style editorial margin note */}
            <p
              className="mt-6 text-2xl text-accent/90 md:text-3xl"
              style={{ fontFamily: 'var(--font-note)' }}
            >
              “figure it out on the ground, not just on slides.”
            </p>

            {/* Personal Elements Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {[
                { label: 'ROOTS', value: 'Originally from Madhubani, Mithila' },
                { label: 'INTEREST', value: 'Entrepreneurship & solving meaningful problems' },
                { label: 'OFF THE DESK', value: 'Exploring cuisines & experimenting with cooking' },
                { label: 'DAILY PRACTICE', value: 'Regular practitioner of yoga and meditation' },
                { label: 'CURIOUS ABOUT', value: 'Consumer behaviour, business models & tech' },
              ].map((item) => (
                <div key={item.label} className="border-l border-line-strong pl-4">
                  <div className="mono-label text-[0.55rem] text-accent">{item.label}</div>
                  <div className="mt-1 text-sm text-subtle">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Circular Cycle — THINK → BUILD → TEST → LEARN → SCALE */}
          <div className="flex flex-col items-center">
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[360px] sm:w-[360px]">
              {/* Rotating dashed track */}
              <svg
                viewBox="0 0 360 360"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="142"
                  fill="none"
                  stroke="var(--color-line-strong)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="92"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                {/* Connecting arrows around ring */}
                {ABOUT_CYCLE.map((_, i) => {
                  const a = ((i * 72 - 90 + 36) * Math.PI) / 180;
                  const x = 180 + Math.cos(a) * 142;
                  const y = 180 + Math.sin(a) * 142;
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="2.5"
                      fill="var(--color-accent)"
                      fillOpacity="0.6"
                    />
                  );
                })}
              </svg>

              {/* Center AK Monogram */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent/60 bg-panel shadow-[0_0_40px_color-mix(in_srgb,var(--color-accent)_16%,transparent)]">
                  <span className="font-display text-3xl font-semibold tracking-[0.14em] text-fg">
                    AK
                  </span>
                </div>
              </div>

              {/* 5 Interactive Orbital Nodes */}
              {ABOUT_CYCLE.map((step, i) => {
                const angleDeg = i * 72 - 90;
                const rad = (angleDeg * Math.PI) / 180;
                const pctX = 50 + (Math.cos(rad) * 142 * 100) / 360;
                const pctY = 50 + (Math.sin(rad) * 142 * 100) / 360;
                const isActive = activeStep === i;

                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    onMouseEnter={() => setActiveStep(i)}
                    data-cursor="interactive"
                    style={{
                      left: `${pctX}%`,
                      top: `${pctY}%`,
                    }}
                    className={`mono-label absolute -translate-x-1/2 -translate-y-1/2 border px-3 py-1.5 text-[0.58rem] transition-all ${
                      isActive
                        ? 'scale-105 border-accent bg-accent text-on-accent shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_40%,transparent)]'
                        : 'border-line-strong bg-canvas/95 text-subtle hover:border-accent hover:text-fg'
                    }`}
                  >
                    {step.key}
                  </button>
                );
              })}
            </div>

            {/* Active phase description */}
            <div className="mt-6 w-full max-w-sm border-t border-line pt-5 text-center">
              <div className="mono-label text-[0.55rem] text-faint">
                THINK → BUILD → TEST → LEARN → SCALE
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={ABOUT_CYCLE[activeStep].key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3"
                >
                  <div className="font-display text-lg font-semibold text-accent">
                    0{activeStep + 1} · {ABOUT_CYCLE[activeStep].title}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                    {ABOUT_CYCLE[activeStep].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Dedicated Minimalist Achievements Block (large numerals, zero certificate cards) */}
        <div className="mt-24 border-t border-line pt-14 md:mt-28">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-fg md:text-3xl">
              Selected <span className="text-accent">Achievements.</span>
            </h3>
            <span className="mono-label text-[0.58rem] text-faint">
              COMPETITIONS &amp; RECOGNITION
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="border-t border-line-strong pt-5"
              >
                <div className="font-display text-4xl font-semibold leading-none text-accent md:text-[2.8rem]">
                  {ach.metric}
                </div>
                <div className="mono-label mt-2 text-[0.58rem] text-faint">
                  AMONG {ach.denominator}
                </div>
                <h4 className="mt-3 text-sm font-medium leading-snug text-fg">
                  {ach.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-subtle">{ach.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
