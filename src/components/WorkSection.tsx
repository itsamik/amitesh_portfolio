import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, RotateCw, X } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';
import { ProjectPlate } from './ProjectPlate';

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const f of PROJECT_FILTERS) {
      if (f === 'All') continue;
      counts[f] = PROJECTS.filter((p) => p.filters.includes(f)).length;
    }
    return counts;
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filters.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    setActiveIndex(0);
    setFlippedId(null);
  }, [activeFilter]);

  const count = visibleProjects.length;
  const activeProject = visibleProjects[activeIndex % count] || PROJECTS[0];

  const stepPrev = () => {
    setFlippedId(null);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const stepNext = () => {
    setFlippedId(null);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  // Keyboard navigation when modal is open or closed
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalProject) {
        if (e.key === 'Escape') setModalProject(null);
        const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
        if (e.key === 'ArrowRight') setModalProject(PROJECTS[(idx + 1) % PROJECTS.length]);
        if (e.key === 'ArrowLeft')
          setModalProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalProject]);

  // Lock background scroll while case-study modal is open
  useEffect(() => {
    if (!modalProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modalProject]);

  return (
    <section
      id="work"
      className="relative z-10 overflow-x-clip px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="01"
          label="SELECTED WORK"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {String(count).padStart(2, '0')} OF {String(PROJECTS.length).padStart(2, '0')} ENTRIES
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
              Real Problems. <span className="text-accent">Real Impact.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle md:text-base"
            >
              A collection of experiences where I&apos;ve worked across strategy, operations,
              growth, analytics and execution. Turn a card over for the snapshot, or open the
              full case study.
            </motion.p>
          </div>
        </div>

        {/* Discipline Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-line py-4">
          <span className="mono-label mr-2 text-[0.6rem] text-faint">DISCIPLINE</span>
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                data-cursor="interactive"
                className={`mono-label flex items-center gap-2 border px-3.5 py-2 text-[0.6rem] transition-all ${
                  active
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line-strong bg-transparent text-subtle hover:border-accent/60 hover:text-fg'
                }`}
              >
                <span>{filter}</span>
                <span className={`opacity-70 ${active ? 'text-on-accent' : 'text-faint'}`}>
                  {filterCounts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Ring Carousel (Desktop & Tablet) */}
        <div className="carousel-stage relative mt-14 hidden h-[495px] w-full items-center justify-center sm:flex">
          {visibleProjects.map((project, idx) => {
            let offset = idx - activeIndex;
            if (count > 2) {
              if (offset > count / 2) offset -= count;
              if (offset < -count / 2) offset += count;
            }
            const absOffset = Math.abs(offset);
            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            const isFlipped = isCenter && flippedId === project.id;

            const translateX = offset * 285;
            const translateZ = -absOffset * 135;
            const rotateY = -offset * 24;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.56 : 0.24;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.76;

            return (
              <motion.div
                key={project.id}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  opacity,
                  scale,
                }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  zIndex: 30 - absOffset * 10,
                  transformStyle: 'preserve-3d',
                }}
                onClick={() => {
                  if (!isCenter) {
                    setFlippedId(null);
                    setActiveIndex(idx);
                  }
                }}
                className={`absolute w-[355px] md:w-[390px] ${
                  isCenter ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className={`card-flip-inner relative h-[465px] w-full ${isFlipped ? 'is-flipped' : ''}`}>
                  {/* FRONT FACE */}
                  <div
                    className="card-face absolute inset-0 flex flex-col justify-between border border-line-strong bg-panel shadow-2xl"
                    style={{
                      background: 'var(--card-glass)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                        <span className="font-mono text-[0.62rem] tracking-[0.18em] text-accent">
                          {project.index}
                        </span>
                        <span className="font-mono text-[0.6rem] tracking-[0.16em] text-faint">
                          {project.year}
                        </span>
                      </div>

                      <ProjectPlate theme={project.visualTheme} accent={project.accentTint} />

                      <div className="p-5">
                        <p className="mono-label text-[0.58rem] text-accent/90">
                          {project.category}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-fg">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-subtle">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-line px-5 py-3.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isCenter) setFlippedId(project.id);
                        }}
                        data-cursor="interactive"
                        className="mono-label flex items-center gap-1.5 text-[0.6rem] text-subtle transition-colors hover:text-accent"
                      >
                        <RotateCw className="h-3 w-3" />
                        Turn over
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalProject(project);
                        }}
                        data-cursor="interactive"
                        className="mono-label flex items-center gap-1.5 text-[0.6rem] text-accent transition-colors hover:text-accent-hi"
                      >
                        Case study
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* BACK FACE — reference-inspired hairline accent border */}
                  <div
                    className="card-face card-face--back absolute inset-0 flex flex-col justify-between border border-accent p-5 shadow-2xl"
                    style={{
                      background: 'var(--card-back-glass)',
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-line pb-3">
                        <span className="mono-label text-[0.58rem] text-accent">
                          {project.index} · {project.statusLabel}
                        </span>
                        <span className="mono-label text-[0.58rem] text-faint">
                          {project.year}
                        </span>
                      </div>

                      <div className="mt-4 space-y-3.5">
                        <div>
                          <div className="mono-label text-[0.55rem] text-faint">CONTEXT</div>
                          <p className="mt-1 line-clamp-3 text-[0.78rem] leading-relaxed text-subtle">
                            {project.problem}
                          </p>
                        </div>

                        <div>
                          <div className="mono-label text-[0.55rem] text-faint">APPROACH</div>
                          <p className="mt-1 line-clamp-3 text-[0.78rem] leading-relaxed text-subtle">
                            {project.approach}
                          </p>
                        </div>

                        <div>
                          <div className="mono-label text-[0.55rem] text-faint">KEY SIGNALS</div>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {project.highlights.map((h) => (
                              <div key={h.label} className="border border-line bg-surface/60 p-2">
                                <div className="font-display text-sm font-semibold text-accent">
                                  {h.value}
                                </div>
                                <div className="mt-0.5 text-[0.62rem] leading-tight text-faint">
                                  {h.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-line pt-3.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlippedId(null);
                        }}
                        data-cursor="interactive"
                        className="mono-label flex items-center gap-1.5 text-[0.6rem] text-subtle hover:text-fg"
                      >
                        <RotateCw className="h-3 w-3" />
                        Front
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalProject(project);
                        }}
                        data-cursor="interactive"
                        className="mono-label flex items-center gap-1.5 bg-accent px-3 py-1.5 text-[0.58rem] text-on-accent hover:bg-accent-hi"
                      >
                        Open dossier
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Clean Stacked Carousel */}
        <div className="mt-10 sm:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeProject.id}-${flippedId === activeProject.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="border border-line-strong bg-panel"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="font-mono text-[0.62rem] tracking-[0.18em] text-accent">
                  {activeProject.index} / {String(count).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.6rem] text-faint">{activeProject.year}</span>
              </div>

              {flippedId === activeProject.id ? (
                <div className="space-y-4 p-5">
                  <div>
                    <div className="mono-label text-[0.56rem] text-accent">CONTEXT</div>
                    <p className="mt-1 text-sm leading-relaxed text-subtle">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div>
                    <div className="mono-label text-[0.56rem] text-accent">APPROACH</div>
                    <p className="mt-1 text-sm leading-relaxed text-subtle">
                      {activeProject.approach}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {activeProject.highlights.map((h) => (
                      <div key={h.label} className="border border-line bg-surface p-2">
                        <div className="font-display text-sm font-semibold text-accent">
                          {h.value}
                        </div>
                        <div className="text-[0.62rem] text-faint">{h.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <ProjectPlate theme={activeProject.visualTheme} accent={activeProject.accentTint} />
                  <div className="p-5">
                    <p className="mono-label text-[0.56rem] text-accent">{activeProject.category}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-fg">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-subtle">
                      {activeProject.summary}
                    </p>
                  </div>
                </>
              )}

              <div className="flex items-center justify-between border-t border-line px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setFlippedId((prev) => (prev === activeProject.id ? null : activeProject.id))
                  }
                  className="mono-label flex items-center gap-1.5 text-[0.6rem] text-subtle"
                >
                  <RotateCw className="h-3 w-3" />
                  {flippedId === activeProject.id ? 'Front' : 'Snapshot'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalProject(activeProject)}
                  className="mono-label flex items-center gap-1.5 text-[0.6rem] text-accent"
                >
                  Case study
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Below-Ring Controls & Active Summary */}
        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous project"
              data-cursor="interactive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next project"
              data-cursor="interactive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="mono-label ml-2 text-[0.6rem] text-faint">
              {String((activeIndex % count) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 md:justify-end">
            {activeProject.highlights.map((h) => (
              <div key={h.label} className="text-center md:text-right">
                <div className="font-display text-lg font-semibold text-fg">{h.value}</div>
                <div className="mono-label text-[0.55rem] text-faint">{h.label}</div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setModalProject(activeProject)}
              data-cursor="interactive"
              className="mono-label border border-accent px-5 py-3 text-[0.62rem] text-accent transition-colors hover:bg-accent hover:text-on-accent"
            >
              See full dossier
            </button>
          </div>
        </div>
      </div>

      {/* Full Case Study Dossier Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} case study`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-line-strong bg-canvas text-fg shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-canvas/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">{modalProject.index}</span>
                  <span className="h-px w-8 bg-line-strong" />
                  <span className="mono-label text-[0.6rem] text-subtle">
                    {modalProject.statusLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close case study"
                  data-cursor="interactive"
                  className="flex h-9 w-9 items-center justify-center border border-line-strong text-subtle transition-colors hover:border-accent hover:text-fg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ProjectPlate theme={modalProject.visualTheme} accent={modalProject.accentTint} />

              <div className="space-y-8 p-6 md:p-10">
                <div>
                  <p className="mono-label text-[0.62rem] text-accent">
                    {modalProject.category} · {modalProject.year}
                  </p>
                  <h3 className="display-md mt-2 text-fg">{modalProject.title}</h3>
                  <p className="mt-1.5 text-sm text-subtle">{modalProject.subtitle}</p>

                  <div className="mt-6 grid grid-cols-1 gap-3 border-y border-line py-5 sm:grid-cols-3">
                    {modalProject.highlights.map((h) => (
                      <div key={h.label}>
                        <div className="font-display text-2xl font-semibold text-accent">
                          {h.value}
                        </div>
                        <div className="mono-label mt-0.5 text-[0.58rem] text-faint">
                          {h.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Structured 6-Part Editorial Case Study */}
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="mono-label text-[0.62rem] text-accent">
                      01 · Problem &amp; Context
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-subtle">
                      {modalProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="mono-label text-[0.62rem] text-accent">02 · My Role</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-fg/90">
                      {modalProject.role}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mono-label text-[0.62rem] text-accent">03 · What I Worked On</h4>
                  <ul className="mt-3 space-y-2.5 border-l border-line-strong pl-4">
                    {modalProject.workedOn.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-subtle">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mono-label text-[0.62rem] text-accent">04 · My Approach</h4>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-subtle">
                    {modalProject.approach}
                  </p>
                </div>

                <div className="grid gap-6 border border-line bg-panel/70 p-5 md:grid-cols-2 md:p-6">
                  <div>
                    <h4 className="mono-label text-[0.6rem] text-accent">
                      05 · Individual Outcomes
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {modalProject.outcomes.individual.map((o) => (
                        <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-fg/90">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <h4 className="mono-label text-[0.6rem] text-faint">
                      Team Context &amp; Attribution
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-subtle">
                      {modalProject.outcomes.teamContext}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mono-label text-[0.62rem] text-accent">
                    06 · Skills Demonstrated
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalProject.skills.map((skill) => (
                      <span
                        key={skill}
                        className="mono-label border border-line-strong bg-surface/60 px-3 py-1.5 text-[0.58rem] text-fg/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Prev / Next Case Study Navigation */}
                <div className="flex items-center justify-between border-t border-line pt-6">
                  {(() => {
                    const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
                    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
                    const next = PROJECTS[(idx + 1) % PROJECTS.length];
                    return (
                      <>
                        <button
                          type="button"
                          onClick={() => setModalProject(prev)}
                          data-cursor="interactive"
                          className="mono-label flex items-center gap-2 text-[0.6rem] text-subtle transition-colors hover:text-accent"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">{prev.title}</span>
                          <span className="sm:hidden">Previous</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setModalProject(next)}
                          data-cursor="interactive"
                          className="mono-label flex items-center gap-2 text-[0.6rem] text-subtle transition-colors hover:text-accent"
                        >
                          <span className="hidden sm:inline">{next.title}</span>
                          <span className="sm:hidden">Next</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
