import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';

type ExpFilter = 'All' | 'Business & Startups' | 'Leadership & Community';

export function ExperienceSection() {
  const [filter, setFilter] = useState<ExpFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>('thynaa-fo');
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const filtered =
    filter === 'All' ? EXPERIENCES : EXPERIENCES.filter((e) => e.type === filter);

  return (
    <section
      id="experience"
      className="relative z-10 px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="02"
          label="EXPERIENCE"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {filtered.length} ROLES · 2020 — PRESENT
            </span>
          }
        />

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="display-lg text-fg"
            >
              Where I&apos;ve worked.{' '}
              <span className="text-accent">What I&apos;ve learned.</span>
            </motion.h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle md:text-base">
              From startups and business operations to technology and community initiatives,
              every experience has shaped how I approach problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Business & Startups', 'Leadership & Community'] as ExpFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  data-cursor="interactive"
                  className={`mono-label border px-3.5 py-2 text-[0.58rem] transition-colors ${
                    filter === tab
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-line-strong text-subtle hover:border-accent/60 hover:text-fg'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        {/* Scroll-Drawn Editorial Timeline */}
        <div ref={timelineRef} className="relative mt-16 md:mt-20">
          {/* Base rail line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[14px] top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated accent spine growing on scroll */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: 'top center' }}
            className="absolute bottom-0 left-[14px] top-0 w-[1.5px] bg-accent shadow-[0_0_12px_var(--color-accent)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {filtered.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isExpanded = expandedId === item.id;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 pl-11 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline center node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-[8px] top-2 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-colors md:left-1/2 md:-translate-x-1/2 ${
                      isExpanded
                        ? 'border-accent bg-accent shadow-[0_0_12px_var(--color-accent)]'
                        : 'border-accent/70 bg-canvas'
                    }`}
                  />

                  {/* Date & Meta column on desktop */}
                  <div
                    className={`hidden flex-col md:flex ${
                      isLeft
                        ? 'order-2 items-start pl-4 text-left'
                        : 'order-1 items-end pr-4 text-right'
                    }`}
                  >
                    <span className="font-mono text-xs tracking-[0.18em] text-accent">
                      {item.duration}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                    <span className="mono-label mt-3 border border-line px-2.5 py-1 text-[0.55rem] text-subtle">
                      {item.badge}
                    </span>
                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={`border-b border-line pb-8 ${
                      isLeft
                        ? 'md:order-1 md:pr-4 md:text-right'
                        : 'md:order-2 md:pl-4 md:text-left'
                    }`}
                  >
                    {/* Mobile date meta */}
                    <div className="mb-2 flex flex-wrap items-center gap-3 md:hidden">
                      <span className="font-mono text-[0.66rem] tracking-[0.14em] text-accent">
                        {item.duration}
                      </span>
                      <span className="font-mono text-[0.6rem] text-faint">{item.location}</span>
                    </div>

                    <div
                      className={`flex items-baseline gap-3 ${
                        isLeft ? 'md:flex-row-reverse' : 'md:flex-row'
                      }`}
                    >
                      <span className="font-mono text-[0.68rem] text-faint">{item.index}</span>
                      <h3 className="font-display text-2xl font-semibold text-fg">
                        {item.company}
                      </h3>
                    </div>

                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-accent/90">
                      {item.designation}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-subtle">
                      {item.description}
                    </p>

                    {/* Highlighted Outcome line */}
                    <p
                      className={`mt-3 text-[0.82rem] font-medium text-fg/92 ${
                        isLeft ? 'md:pl-8' : 'md:pr-8'
                      }`}
                    >
                      <span className="mr-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-accent">
                        Impact
                      </span>
                      {item.outcome}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      data-cursor="interactive"
                      className={`mono-label mt-4 inline-flex items-center gap-1.5 text-[0.58rem] text-faint transition-colors hover:text-accent ${
                        isLeft ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <span>{isExpanded ? 'Hide details' : 'Responsibilities & skills'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? 'rotate-180 text-accent' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 space-y-3 overflow-hidden"
                      >
                        <ul className="space-y-1.5 text-left text-[0.82rem] leading-relaxed text-subtle">
                          {item.responsibilities.map((r) => (
                            <li
                              key={r}
                              className={`flex gap-2 ${
                                isLeft ? 'md:flex-row-reverse md:text-right' : ''
                              }`}
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>

                        <div
                          className={`flex flex-wrap gap-1.5 pt-1 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          {item.skills.map((s) => (
                            <span
                              key={s}
                              className="mono-label border border-line bg-surface/50 px-2.5 py-1 text-[0.54rem] text-subtle"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Education Editorial Strip */}
        <div className="mt-24 border-t border-line pt-12">
          <div className="mono-label mb-8 text-[0.65rem] text-accent">
            EDUCATION &amp; ACADEMIC FOUNDATION
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div key={edu.school} className="border-l border-line-strong pl-5">
                <div className="font-mono text-[0.62rem] tracking-[0.16em] text-faint">
                  {edu.duration} · {edu.location}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-fg">
                  {edu.school}
                </h3>
                <p className="mt-1 text-sm text-fg/85">{edu.degree}</p>
                <p className="mt-2 text-xs leading-relaxed text-subtle">{edu.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
