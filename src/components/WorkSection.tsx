import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const dragDelta = useRef<number>(0);
  const wheelLock = useRef<number>(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const savedScrollY = useRef<number>(0);
  const dossierScrollRef = useRef<HTMLDivElement>(null);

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
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFilter]);

  const count = visibleProjects.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;
  const activeProject = visibleProjects[safeIndex] || PROJECTS[0];

  const stepPrev = useCallback(() => {
    setFlippedId(null);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const stepNext = useCallback(() => {
    setFlippedId(null);
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  // Sync mobile horizontal snap track when arrows are clicked
  useEffect(() => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const card = el.children[safeIndex] as HTMLElement | undefined;
    if (card) {
      const targetLeft = card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
      if (Math.abs(el.scrollLeft - targetLeft) > 24) {
        el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    }
  }, [safeIndex]);

  // Horizontal wheel scrolling over the 3D carousel stage
  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    // Engage when user scrolls horizontally OR holds shift+wheel
    if (absX > 14 && absX >= absY * 0.7) {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock.current < 320) return;
      wheelLock.current = now;
      if (e.deltaX > 0) stepNext();
      else stepPrev();
    }
  };

  // Pointer drag sideways across the 3D stage
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    dragDelta.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    dragDelta.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    const dx = dragDelta.current;
    dragStartX.current = null;
    dragDelta.current = 0;
    setIsDragging(false);
    if (dx < -48) stepNext();
    else if (dx > 48) stepPrev();
  };

  // Update active index from native mobile horizontal scroll
  const handleMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el || el.children.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }
    if (closestIdx !== safeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  // Strict background scroll lock when a dossier overlay is open
  useEffect(() => {
    if (!modalProject) return;

    savedScrollY.current = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevScrollBehavior = html.style.scrollBehavior;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY.current}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    // Scroll dossier content back to top whenever switching projects
    if (dossierScrollRef.current) {
      dossierScrollRef.current.scrollTop = 0;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollY.current);
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [modalProject]);

  // Reset internal scroll when switching to next/prev project inside modal
  useEffect(() => {
    if (modalProject && dossierScrollRef.current) {
      dossierScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [modalProject]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!modalProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProject(null);
      const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
      if (e.key === 'ArrowRight') setModalProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      if (e.key === 'ArrowLeft')
        setModalProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalProject]);

  const modalIndex = modalProject ? PROJECTS.findIndex((p) => p.id === modalProject.id) : -1;
  const prevModalProject =
    modalIndex >= 0 ? PROJECTS[(modalIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextModalProject =
    modalIndex >= 0 ? PROJECTS[(modalIndex + 1) % PROJECTS.length] : null;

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
              growth, analytics and execution. Scroll or drag sideways, click a card to flip it,
              or open the full dossier.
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
      </div>

      {/* Desktop/Tablet 3D Cylindrical Horizontal Scroll Ring (edge-bleeding like reference) */}
      <div
        onWheel={handleStageWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`carousel-stage relative mt-14 hidden h-[505px] w-full select-none items-center justify-center overflow-x-clip sm:flex ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-label="Horizontal project carousel — drag, scroll sideways, or use arrows"
      >
        {visibleProjects.map((project, idx) => {
          let offset = idx - safeIndex;
          if (count > 2) {
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
          }
          const absOffset = Math.abs(offset);
          if (absOffset > 3) return null;

          const isCenter = offset === 0;
          const isFlipped = isCenter && flippedId === project.id;

          // Reference-faithful cylindrical arc spacing (~324x455 active card, ±1 flanking ~48px gap, rear peeking)
          const angleStep = count > 4 ? (offset * Math.PI) / 4.2 : offset * 0.65;
          const translateX = Math.sin(angleStep) * (absOffset === 1 ? 395 : absOffset === 2 ? 640 : 790);
          const translateZ = -absOffset * (absOffset === 1 ? 120 : absOffset === 2 ? 255 : 380);
          const rotateY = -offset * (absOffset === 1 ? 26 : absOffset === 2 ? 46 : 62);
          const opacity = isCenter ? 1 : absOffset === 1 ? 0.68 : absOffset === 2 ? 0.34 : 0.14;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.92 : absOffset === 2 ? 0.8 : 0.68;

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
                zIndex: 40 - absOffset * 10,
                transformStyle: 'preserve-3d',
              }}
              onClick={() => {
                if (!isCenter) {
                  setFlippedId(null);
                  setActiveIndex(idx);
                }
              }}
              className={`absolute w-[328px] md:w-[348px] ${
                isCenter ? 'cursor-pointer' : 'cursor-pointer'
              }`}
            >
              <div
                className={`card-flip-inner relative h-[458px] w-full ${
                  isFlipped ? 'is-flipped' : ''
                }`}
                onClick={(e) => {
                  if (!isCenter) return;
                  if ((e.target as HTMLElement).closest('button')) return;
                  setFlippedId((prev) => (prev === project.id ? null : project.id));
                }}
              >
                {/* FRONT FACE */}
                <div
                  className={`card-face absolute inset-0 flex flex-col justify-between border shadow-2xl transition-colors ${
                    isCenter ? 'border-accent/85' : 'border-line-strong'
                  }`}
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
                      <p className="mono-label text-[0.56rem] text-accent/90">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-tight text-fg">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[0.8rem] leading-relaxed text-subtle">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-line px-5 py-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCenter) setFlippedId(project.id);
                        else setActiveIndex(idx);
                      }}
                      data-cursor="interactive"
                      className="mono-label flex items-center gap-1.5 text-[0.58rem] text-subtle transition-colors hover:text-accent"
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
                      className="mono-label flex items-center gap-1.5 text-[0.58rem] text-accent transition-colors hover:text-accent-hi"
                    >
                      Open dossier
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="card-face card-face--back absolute inset-0 flex flex-col justify-between border border-accent p-5 shadow-2xl"
                  style={{
                    background: 'var(--card-back-glass)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-line pb-3">
                      <span className="mono-label text-[0.56rem] text-accent">
                        {project.index} · {project.statusLabel}
                      </span>
                      <span className="mono-label text-[0.56rem] text-faint">
                        {project.year}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3.5">
                      <div>
                        <div className="mono-label text-[0.54rem] text-faint">PROBLEM</div>
                        <p className="mt-1 line-clamp-3 text-[0.76rem] leading-relaxed text-subtle">
                          {project.problem}
                        </p>
                      </div>

                      <div>
                        <div className="mono-label text-[0.54rem] text-faint">APPROACH</div>
                        <p className="mt-1 line-clamp-3 text-[0.76rem] leading-relaxed text-subtle">
                          {project.approach}
                        </p>
                      </div>

                      <div>
                        <div className="mono-label text-[0.54rem] text-faint">HIGHLIGHTS</div>
                        <div className="mt-2 grid grid-cols-3 gap-1.5">
                          {project.highlights.map((h) => (
                            <div key={h.label} className="border border-line bg-surface/60 p-2">
                              <div className="font-display text-xs font-semibold text-accent">
                                {h.value}
                              </div>
                              <div className="mt-0.5 text-[0.58rem] leading-tight text-faint">
                                {h.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-line pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlippedId(null);
                      }}
                      data-cursor="interactive"
                      className="mono-label flex items-center gap-1.5 text-[0.58rem] text-subtle hover:text-fg"
                    >
                      <RotateCw className="h-3 w-3" />
                      Turn back
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalProject(project);
                      }}
                      data-cursor="interactive"
                      className="mono-label flex items-center gap-1.5 bg-accent px-3 py-1.5 text-[0.56rem] text-on-accent hover:bg-accent-hi"
                    >
                      See full dossier
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Native Horizontal Scroll-Snap Track */}
      <div className="mt-10 sm:hidden">
        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {visibleProjects.map((project, idx) => {
            const isFlipped = flippedId === project.id;
            return (
              <div
                key={project.id}
                className="w-[84vw] shrink-0 snap-center border border-line-strong bg-panel"
                onClick={() => setActiveIndex(idx)}
              >
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-accent">
                    {project.index} / {String(count).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[0.6rem] text-faint">{project.year}</span>
                </div>

                {isFlipped ? (
                  <div className="min-h-[300px] space-y-4 p-5">
                    <div>
                      <div className="mono-label text-[0.55rem] text-accent">PROBLEM</div>
                      <p className="mt-1 text-sm leading-relaxed text-subtle">{project.problem}</p>
                    </div>
                    <div>
                      <div className="mono-label text-[0.55rem] text-accent">APPROACH</div>
                      <p className="mt-1 text-sm leading-relaxed text-subtle">{project.approach}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {project.highlights.map((h) => (
                        <div key={h.label} className="border border-line bg-surface p-2">
                          <div className="font-display text-sm font-semibold text-accent">
                            {h.value}
                          </div>
                          <div className="text-[0.6rem] text-faint">{h.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <ProjectPlate theme={project.visualTheme} accent={project.accentTint} />
                    <div className="p-5">
                      <p className="mono-label text-[0.56rem] text-accent">{project.category}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-fg">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-subtle">
                        {project.summary}
                      </p>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between border-t border-line px-4 py-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlippedId((prev) => (prev === project.id ? null : project.id));
                    }}
                    className="mono-label flex items-center gap-1.5 text-[0.6rem] text-subtle"
                  >
                    <RotateCw className="h-3 w-3" />
                    {isFlipped ? 'Front' : 'Snapshot'}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalProject(project);
                    }}
                    className="mono-label flex items-center gap-1.5 text-[0.6rem] text-accent"
                  >
                    Open dossier
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mono-label mt-1 text-center text-[0.55rem] text-faint">
          SWIPE SIDEWAYS TO EXPLORE →
        </p>
      </div>

      {/* Below-Ring Controls + Horizontal Position Scrubber */}
      <div className="mx-auto mt-10 max-w-6xl border-t border-line pt-7">
        {/* Interactive Horizontal Indicator Track */}
        <div className="mb-7 flex items-center gap-2">
          {visibleProjects.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => {
                setFlippedId(null);
                setActiveIndex(i);
              }}
              aria-label={`Scroll to ${proj.title}`}
              data-cursor="interactive"
              className="group flex-1 py-2"
            >
              <span
                className={`block h-[2px] w-full transition-all duration-300 ${
                  i === safeIndex
                    ? 'bg-accent shadow-[0_0_8px_var(--color-accent)]'
                    : 'bg-line-strong group-hover:bg-subtle'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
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
            <div className="ml-2">
              <div className="mono-label text-[0.6rem] text-faint">
                {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </div>
              <div className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-subtle">
                {flippedId === activeProject.id
                  ? 'Click card to turn back'
                  : 'Drag · scroll sideways · click card to flip'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 md:justify-end">
            {activeProject.highlights.map((h) => (
              <div key={h.label} className="text-center md:text-right">
                <div className="font-display text-lg font-semibold text-fg">{h.value}</div>
                <div className="mono-label text-[0.54rem] text-faint">{h.label}</div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setModalProject(activeProject)}
              data-cursor="interactive"
              className="mono-label flex items-center gap-2 border border-accent px-5 py-3 text-[0.62rem] text-accent transition-colors hover:bg-accent hover:text-on-accent"
            >
              See the dossier
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* FULL SCROLL-LOCKED DOSSIER OVERLAY — Positioned cleanly BELOW the fixed header with side-close strips */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setModalProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} dossier`}
            className="fixed inset-x-0 bottom-0 top-[72px] z-[80] flex items-stretch justify-center bg-black/82 backdrop-blur-md md:top-[78px]"
          >
            {/* LEFT Click-to-Close Side Area + Prev Project Control (Desktop) */}
            <div
              onClick={() => setModalProject(null)}
              aria-label="Click side area to close dossier"
              className="group relative hidden w-16 shrink-0 cursor-pointer flex-col items-center justify-between py-8 lg:flex xl:w-28"
            >
              <span className="mono-label -rotate-90 whitespace-nowrap text-[0.54rem] text-[#7b7d73] transition-colors group-hover:text-[#b7d66b]">
                CLOSE ×
              </span>

              {prevModalProject && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalProject(prevModalProject);
                  }}
                  aria-label={`Previous dossier: ${prevModalProject.title}`}
                  data-cursor="interactive"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#393f32] bg-[#0b0c0a]/85 text-[#f4f1ea] transition-colors hover:border-[#b7d66b] hover:text-[#b7d66b]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <span className="h-6" />
            </div>

            {/* Central Independently Scrollable Dossier Panel */}
            <motion.div
              ref={dossierScrollRef}
              initial={{ opacity: 0, y: 26, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-3 h-[calc(100%-24px)] w-full max-w-5xl overflow-y-auto overscroll-contain border border-line-strong bg-canvas text-fg shadow-2xl mx-3 md:my-5 md:h-[calc(100%-40px)] lg:mx-0"
            >
              {/* Sticky Internal Header Bar (never behind site navbar) */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-canvas/95 px-5 py-3.5 backdrop-blur-md md:px-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">
                    DOSSIER {modalProject.index}
                  </span>
                  <span className="hidden h-px w-8 bg-line-strong sm:block" />
                  <span className="mono-label hidden text-[0.58rem] text-subtle sm:inline">
                    {modalProject.statusLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalProject(null)}
                    data-cursor="interactive"
                    className="mono-label flex items-center gap-1.5 border border-line-strong px-3.5 py-2 text-[0.58rem] text-subtle transition-colors hover:border-accent hover:text-fg"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Reference-faithful Editorial Dossier Layout */}
              <div className="space-y-10 p-6 md:p-10">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
                  {/* Left Metadata Column */}
                  <div className="space-y-6">
                    <div>
                      <p className="mono-label text-[0.6rem] text-accent">
                        DOSSIER {modalProject.index}
                      </p>
                      <h3 className="display-md mt-2 text-fg">{modalProject.title}</h3>
                      <p className="mono-label mt-2 text-[0.58rem] text-accent/85">
                        {modalProject.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5">
                      <div>
                        <div className="mono-label text-[0.54rem] text-faint">YEARS</div>
                        <div className="mt-1 text-sm text-fg">{modalProject.year}</div>
                      </div>
                      <div>
                        <div className="mono-label text-[0.54rem] text-faint">CATEGORY</div>
                        <div className="mt-1 text-sm text-fg">
                          {modalProject.filters.join(' · ')}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <div className="mono-label text-[0.54rem] text-faint">ROLE</div>
                        <div className="mt-1 text-sm text-fg/90">{modalProject.role}</div>
                      </div>
                    </div>

                    <div>
                      <div className="mono-label mb-2.5 text-[0.54rem] text-faint">
                        SKILLS DEMONSTRATED
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {modalProject.skills.map((skill) => (
                          <span
                            key={skill}
                            className="mono-label border border-line-strong bg-surface/60 px-2.5 py-1 text-[0.54rem] text-fg/85"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Corner-Bracketed Plate Viewer (exact reference motif) */}
                  <div>
                    <div className="relative p-2">
                      {/* 4 accent corner brackets */}
                      <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-accent" />
                      <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-accent" />
                      <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent" />
                      <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-accent" />

                      <ProjectPlate theme={modalProject.visualTheme} accent={modalProject.accentTint} />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between px-2">
                      <span className="mono-label text-[0.54rem] text-faint">
                        PLATE {modalProject.index} · {modalProject.statusLabel}
                      </span>
                      <span className="mono-label text-[0.54rem] text-accent">
                        VERIFIED RESUME DATA
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-subtle md:text-[0.95rem]">
                      {modalProject.summary}
                    </p>
                  </div>
                </div>

                {/* Highlights Strip */}
                <div className="grid grid-cols-1 gap-4 border-y border-line py-6 sm:grid-cols-3">
                  {modalProject.highlights.map((h) => (
                    <div key={h.label}>
                      <div className="font-display text-3xl font-semibold text-accent">
                        {h.value}
                      </div>
                      <div className="mono-label mt-1 text-[0.58rem] text-faint">{h.label}</div>
                    </div>
                  ))}
                </div>

                {/* Full 3-Column + Context Case Study Write-up */}
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="mono-label text-[0.62rem] text-accent">
                      01 · Problem &amp; Context
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-subtle">
                      {modalProject.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="mono-label text-[0.62rem] text-accent">02 · My Approach</h4>
                    <p className="mt-3 text-sm leading-relaxed text-subtle">
                      {modalProject.approach}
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

                <div className="grid gap-6 border border-line bg-panel/70 p-5 md:grid-cols-2 md:p-6">
                  <div>
                    <h4 className="mono-label text-[0.6rem] text-accent">
                      04 · Individual Outcomes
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
                      05 · Team Context &amp; Attribution
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-subtle">
                      {modalProject.outcomes.teamContext}
                    </p>
                  </div>
                </div>

                {/* Footer Prev/Next Navigation */}
                <div className="flex items-center justify-between border-t border-line pt-6">
                  {prevModalProject && (
                    <button
                      type="button"
                      onClick={() => setModalProject(prevModalProject)}
                      data-cursor="interactive"
                      className="mono-label flex items-center gap-2 text-[0.6rem] text-subtle transition-colors hover:text-accent"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{prevModalProject.title}</span>
                      <span className="sm:hidden">Previous</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalProject(null)}
                    data-cursor="interactive"
                    className="mono-label border border-line-strong px-4 py-2 text-[0.58rem] text-subtle hover:border-accent hover:text-fg"
                  >
                    Return to Work
                  </button>
                  {nextModalProject && (
                    <button
                      type="button"
                      onClick={() => setModalProject(nextModalProject)}
                      data-cursor="interactive"
                      className="mono-label flex items-center gap-2 text-[0.6rem] text-subtle transition-colors hover:text-accent"
                    >
                      <span className="hidden sm:inline">{nextModalProject.title}</span>
                      <span className="sm:hidden">Next</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* RIGHT Click-to-Close Side Area + Close & Next Project Controls (Desktop) */}
            <div
              onClick={() => setModalProject(null)}
              aria-label="Click side area to close dossier"
              className="group relative hidden w-16 shrink-0 cursor-pointer flex-col items-center justify-between py-8 lg:flex xl:w-28"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalProject(null);
                }}
                aria-label="Close dossier"
                data-cursor="interactive"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#393f32] bg-[#0b0c0a]/85 text-[#f4f1ea] transition-colors hover:border-[#b7d66b] hover:text-[#b7d66b]"
              >
                <X className="h-4 w-4" />
              </button>

              {nextModalProject && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalProject(nextModalProject);
                  }}
                  aria-label={`Next dossier: ${nextModalProject.title}`}
                  data-cursor="interactive"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#393f32] bg-[#0b0c0a]/85 text-[#f4f1ea] transition-colors hover:border-[#b7d66b] hover:text-[#b7d66b]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}

              <span className="mono-label rotate-90 whitespace-nowrap text-[0.54rem] text-[#7b7d73] transition-colors group-hover:text-[#b7d66b]">
                ESC / CLOSE
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
