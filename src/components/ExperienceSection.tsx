import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';

type ExpFilter = 'All' | 'Business & Startups' | 'Leadership & Community';

const ROW_STEP_DESKTOP = 215; // Vertical spacing per milestone (matches ~410px full 360° pitch!)
const HELIX_AMPLITUDE = 104; // Half-width of outer spiral (~208px core, ~340px w/ socket glow & halo)
const HELIX_SVG_WIDTH = 340;
const HELIX_CENTER_X = HELIX_SVG_WIDTH / 2;

export function ExperienceSection() {
  const [filter, setFilter] = useState<ExpFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>('thynaa-fo');
  const [scrollPhase, setScrollPhase] = useState<number>(0);
  const [scrollRatio, setScrollRatio] = useState<number>(0.18);

  const timelineRef = useRef<HTMLDivElement>(null);

  const filtered =
    filter === 'All' ? EXPERIENCES : EXPERIENCES.filter((e) => e.type === filter);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 40%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setScrollRatio(clamped);
    // Gentle 3D DNA rotation tied directly to scroll depth
    setScrollPhase(clamped * Math.PI * 2.2);
  });

  const totalHeight = Math.max(520, filtered.length * ROW_STEP_DESKTOP + 120);
  const activeMilestoneIdx = Math.min(
    filtered.length - 1,
    Math.max(0, Math.floor(scrollRatio * filtered.length))
  );
  const activeItem = filtered[activeMilestoneIdx] || filtered[0];

  // Build parametric 3D double-helix strands + depth-sorted rungs & socket caps
  const helixGeometry = useMemo(() => {
    const pitch = ROW_STEP_DESKTOP * 2.05; // Full 360° turn ~440px (matches reference ~380-420px!)
    const omega = (Math.PI * 2) / pitch;
    const sampleStep = 14;
    const samples: Array<{
      y: number;
      ax: number;
      az: number;
      bx: number;
      bz: number;
    }> = [];

    for (let y = 24; y <= totalHeight - 24; y += sampleStep) {
      const theta = y * omega + scrollPhase;
      samples.push({
        y,
        ax: HELIX_CENTER_X + Math.sin(theta) * HELIX_AMPLITUDE,
        az: Math.cos(theta),
        bx: HELIX_CENTER_X + Math.sin(theta + Math.PI) * HELIX_AMPLITUDE,
        bz: Math.cos(theta + Math.PI),
      });
    }

    // Segments for front/back depth-sorted ribbon rendering
    const backSegments: Array<{ x1: number; y1: number; x2: number; y2: number; depth: number; strand: 'A' | 'B' }> = [];
    const frontSegments: Array<{ x1: number; y1: number; x2: number; y2: number; depth: number; strand: 'A' | 'B' }> = [];

    for (let i = 0; i < samples.length - 1; i++) {
      const p1 = samples[i];
      const p2 = samples[i + 1];
      const zA = (p1.az + p2.az) / 2;
      const zB = (p1.bz + p2.bz) / 2;

      const segA = { x1: p1.ax, y1: p1.y, x2: p2.ax, y2: p2.y, depth: zA, strand: 'A' as const };
      const segB = { x1: p1.bx, y1: p1.y, x2: p2.bx, y2: p2.y, depth: zB, strand: 'B' as const };

      if (zA < 0) backSegments.push(segA);
      else frontSegments.push(segA);

      if (zB < 0) backSegments.push(segB);
      else frontSegments.push(segB);
    }

    // Horizontal base-pair rungs with socket caps (spaced cleanly every ~42px)
    const rungs = [];
    for (let i = 0; i < samples.length; i += 3) {
      const s = samples[i];
      rungs.push({
        y: s.y,
        ax: s.ax,
        bx: s.bx,
        az: s.az,
        bz: s.bz,
        avgDepth: (Math.abs(s.az) + Math.abs(s.bz)) / 2,
      });
    }

    // Floating ambient glow particles around the spiral
    const motes = Array.from({ length: 28 }).map((_, i) => {
      const y = ((i * 97 + 40) % (totalHeight - 80)) + 40;
      const side = i % 2 === 0 ? -1 : 1;
      const drift = Math.sin(scrollPhase * 0.7 + i * 1.4) * 14;
      const x = HELIX_CENTER_X + side * (78 + (i % 5) * 18) + drift;
      return { x, y, r: i % 4 === 0 ? 2.2 : 1.3, o: i % 3 === 0 ? 0.55 : 0.28 };
    });

    return { backSegments, frontSegments, rungs, motes, pitch, omega };
  }, [totalHeight, scrollPhase]);

  const baseRingY = Math.min(totalHeight - 60, Math.max(70, scrollRatio * (totalHeight - 130) + 65));

  return (
    <section
      id="experience"
      className="relative z-10 overflow-x-clip px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="02"
          label="EXPERIENCE"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {String(activeMilestoneIdx + 1).padStart(2, '0')} /{' '}
              {String(filtered.length).padStart(2, '0')} · 2020 — PRESENT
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
              Scroll to turn the double helix. Two interlocking strands carrying startups,
              operations, analytics, and leadership milestones from 2020 to present.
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

        {/* DESKTOP 3D-PROJECTED DOUBLE-HELIX DNA TIMELINE */}
        <div
          ref={timelineRef}
          className="relative mt-16 hidden md:block"
          style={{ minHeight: `${totalHeight}px` }}
        >
          {/* Central Double-Helix DNA SVG Stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
            style={{ width: `${HELIX_SVG_WIDTH}px`, height: `${totalHeight}px` }}
          >
            <svg
              viewBox={`0 0 ${HELIX_SVG_WIDTH} ${totalHeight}`}
              className="h-full w-full overflow-visible"
            >
              <defs>
                <filter id="dnaGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="rungGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="var(--color-line-strong)" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.85" />
                </linearGradient>
                <radialGradient id="baseRingGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.22" />
                  <stop offset="65%" stopColor="var(--color-accent)" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient halo behind current scroll focal zone */}
              <ellipse
                cx={HELIX_CENTER_X}
                cy={baseRingY}
                rx="168"
                ry="34"
                fill="url(#baseRingGlow)"
              />

              {/* Subtle central axis guide */}
              <line
                x1={HELIX_CENTER_X}
                y1="0"
                x2={HELIX_CENTER_X}
                y2={totalHeight}
                stroke="var(--color-line)"
                strokeWidth="1"
                strokeDasharray="3 8"
                opacity="0.6"
              />

              {/* Back-side strand segments (occluded behind rungs) */}
              {helixGeometry.backSegments.map((seg, idx) => (
                <line
                  key={`b-${idx}`}
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke={seg.strand === 'A' ? 'var(--color-line-strong)' : '#2f3529'}
                  strokeWidth={6 + seg.depth * 2}
                  strokeLinecap="round"
                  opacity={0.42 + (seg.depth + 1) * 0.16}
                />
              ))}

              {/* Base-pair rungs with faceted glowing socket caps */}
              {helixGeometry.rungs.map((r, idx) => {
                const isLit = r.y <= baseRingY + 40;
                const rungStroke = isLit ? 'url(#rungGrad)' : 'var(--color-line)';
                const capSizeA = 2.8 + (r.az + 1) * 1.1;
                const capSizeB = 2.8 + (r.bz + 1) * 1.1;
                return (
                  <g key={`r-${idx}`} opacity={isLit ? 0.9 : 0.38}>
                    <line
                      x1={r.ax}
                      y1={r.y}
                      x2={r.bx}
                      y2={r.y}
                      stroke={rungStroke}
                      strokeWidth={isLit ? '2.2' : '1.4'}
                    />
                    <circle
                      cx={r.ax}
                      cy={r.y}
                      r={capSizeA}
                      fill={isLit ? 'var(--color-accent)' : 'var(--color-line-strong)'}
                      opacity={r.az >= 0 ? 0.95 : 0.4}
                    />
                    <circle
                      cx={r.bx}
                      cy={r.y}
                      r={capSizeB}
                      fill={isLit ? 'var(--color-accent-hi)' : 'var(--color-line-strong)'}
                      opacity={r.bz >= 0 ? 0.95 : 0.4}
                    />
                  </g>
                );
              })}

              {/* Front-side metallic ribbon strands (weave OVER back strand & rungs) */}
              {helixGeometry.frontSegments.map((seg, idx) => {
                const isLit = seg.y1 <= baseRingY + 40;
                return (
                  <g key={`f-${idx}`}>
                    <line
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={seg.x2}
                      y2={seg.y2}
                      stroke="#1b1f17"
                      strokeWidth={8.5 + seg.depth * 3.2}
                      strokeLinecap="round"
                    />
                    <line
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={seg.x2}
                      y2={seg.y2}
                      stroke={
                        isLit
                          ? seg.strand === 'A'
                            ? 'var(--color-accent)'
                            : 'var(--color-olive)'
                          : 'var(--color-line-strong)'
                      }
                      strokeWidth={isLit ? 2.4 + seg.depth * 1.4 : 1.6}
                      strokeLinecap="round"
                      opacity={isLit ? 0.72 + seg.depth * 0.25 : 0.45}
                    />
                  </g>
                );
              })}

              {/* Dual-ring glowing radial base anchor tracking scroll */}
              <g style={{ transition: 'transform 0.15s ease-out' }}>
                <ellipse
                  cx={HELIX_CENTER_X}
                  cy={baseRingY}
                  rx="148"
                  ry="20"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                />
                <ellipse
                  cx={HELIX_CENTER_X}
                  cy={baseRingY}
                  rx="124"
                  ry="15"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity="0.88"
                  strokeWidth="1.6"
                  filter="url(#dnaGlow)"
                />
              </g>

              {/* Floating ambient glow motes */}
              {helixGeometry.motes.map((m, i) => (
                <circle
                  key={`m-${i}`}
                  cx={m.x}
                  cy={m.y}
                  r={m.r}
                  fill="var(--color-accent)"
                  opacity={m.o}
                />
              ))}

              {/* Milestone glowing anchor sockets on alternating strands */}
              {filtered.map((item, idx) => {
                const y = idx * ROW_STEP_DESKTOP + 92;
                const theta = y * helixGeometry.omega + scrollPhase;
                const isLeft = idx % 2 === 0;
                const rawAx = HELIX_CENTER_X + Math.sin(theta) * HELIX_AMPLITUDE;
                const rawBx = HELIX_CENTER_X + Math.sin(theta + Math.PI) * HELIX_AMPLITUDE;
                // Anchor each milestone cleanly to whichever strand side faces outward
                const nodeX = isLeft ? Math.min(rawAx, rawBx) : Math.max(rawAx, rawBx);
                const isActive = idx === activeMilestoneIdx || expandedId === item.id;
                const leaderEdgeX = isLeft ? 0 : HELIX_SVG_WIDTH;

                return (
                  <g key={`node-${item.id}`}>
                    <line
                      x1={leaderEdgeX}
                      y1={y}
                      x2={nodeX}
                      y2={y}
                      stroke={isActive ? 'var(--color-accent)' : 'var(--color-line-strong)'}
                      strokeWidth={isActive ? '1.3' : '0.9'}
                      strokeDasharray={isActive ? undefined : '2 4'}
                      opacity={isActive ? 0.95 : 0.65}
                    />
                    <circle
                      cx={nodeX}
                      cy={y}
                      r={isActive ? 7.5 : 5}
                      fill={isActive ? 'var(--color-accent)' : 'var(--color-canvas)'}
                      stroke="var(--color-accent)"
                      strokeWidth="1.8"
                      filter={isActive ? 'url(#dnaGlow)' : undefined}
                    />
                    {isActive && (
                      <circle
                        cx={nodeX}
                        cy={y}
                        r="13"
                        fill="none"
                        stroke="var(--color-accent)"
                        strokeOpacity="0.38"
                        strokeWidth="1"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Alternating Experience Milestone Entries Tethered to the Two Strands */}
          <div className="relative z-10">
            {filtered.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isExpanded = expandedId === item.id;
              const isActive = idx === activeMilestoneIdx;
              const topY = idx * ROW_STEP_DESKTOP + 24;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: isLeft ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    top: `${topY}px`,
                    width: 'calc(50% - 172px)',
                    ...(isLeft ? { left: 0 } : { right: 0 }),
                  }}
                  className={`transition-opacity duration-300 ${
                    isLeft ? 'pr-4 text-right' : 'pl-4 text-left'
                  }`}
                >
                  <div
                    className={`group border bg-panel/80 p-5 backdrop-blur-sm transition-all ${
                      isExpanded || isActive
                        ? 'border-accent/80 shadow-[0_0_28px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]'
                        : 'border-line hover:border-line-strong'
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2.5 ${
                        isLeft ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                        {item.duration}
                      </span>
                      <span className="mono-label border border-line px-2 py-0.5 text-[0.52rem] text-subtle">
                        {item.badge}
                      </span>
                    </div>

                    <div
                      className={`mt-2 flex items-baseline gap-2.5 ${
                        isLeft ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <span className="font-mono text-[0.62rem] text-faint">{item.index}</span>
                      <h3 className="font-display text-xl font-semibold leading-tight text-fg">
                        {item.company}
                      </h3>
                    </div>

                    <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-accent/90">
                      {item.designation}
                    </p>

                    <div
                      className={`mt-1.5 flex items-center gap-1 font-mono text-[0.56rem] text-faint ${
                        isLeft ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      <span>{item.location}</span>
                    </div>

                    <p className="mt-2.5 text-[0.8rem] leading-relaxed text-subtle">
                      {item.outcome}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      data-cursor="interactive"
                      className={`mono-label mt-3 inline-flex items-center gap-1.5 text-[0.55rem] text-faint transition-colors hover:text-accent ${
                        isLeft ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{isExpanded ? 'Hide details' : 'View role details'}</span>
                      <ChevronDown
                        className={`h-3 w-3 transition-transform ${
                          isExpanded ? 'rotate-180 text-accent' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-2.5 border-t border-line pt-3">
                        <p className="text-[0.78rem] leading-relaxed text-subtle">
                          {item.description}
                        </p>
                        <ul className="space-y-1.5 text-[0.76rem] leading-relaxed text-fg/85">
                          {item.responsibilities.map((r) => (
                            <li
                              key={r}
                              className={`flex gap-2 ${
                                isLeft ? 'flex-row-reverse text-right' : 'text-left'
                              }`}
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                        <div
                          className={`flex flex-wrap gap-1 pt-1 ${
                            isLeft ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {item.skills.map((s) => (
                            <span
                              key={s}
                              className="mono-label border border-line bg-surface/60 px-2 py-0.5 text-[0.5rem] text-subtle"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Readout Bar (Desktop, echoes reference bottom readout) */}
        {activeItem && (
          <div className="mt-6 hidden items-center justify-between border border-line bg-panel/80 px-6 py-4 md:flex">
            <div>
              <span className="mono-label text-[0.56rem] text-accent">
                ACTIVE STRAND NODE · {activeItem.index} / {String(filtered.length).padStart(2, '0')}
              </span>
              <div className="mt-1 font-display text-lg font-semibold text-fg">
                {activeItem.company} —{' '}
                <span className="font-normal text-subtle">{activeItem.designation}</span>
              </div>
            </div>
            <span className="mono-label text-[0.58rem] text-faint">{activeItem.duration}</span>
          </div>
        )}

        {/* MOBILE COMPACT DOUBLE-HELIX RAIL + READABLE SINGLE-COLUMN CARDS */}
        <div className="relative mt-12 md:hidden">
          {/* Compact Left DNA Spiral Rail */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 46 ${Math.max(400, filtered.length * 165)}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-11"
          >
            {Array.from({ length: filtered.length * 8 }).map((_, i) => {
              const step = 20;
              const y1 = i * step;
              const y2 = (i + 1) * step;
              const a1 = y1 * 0.045;
              const a2 = y2 * 0.045;
              const x1a = 23 + Math.sin(a1) * 14;
              const x2a = 23 + Math.sin(a2) * 14;
              const x1b = 23 + Math.sin(a1 + Math.PI) * 14;
              const x2b = 23 + Math.sin(a2 + Math.PI) * 14;
              return (
                <g key={i}>
                  {i % 2 === 0 && (
                    <line
                      x1={x1a}
                      y1={y1}
                      x2={x1b}
                      y2={y1}
                      stroke="var(--color-accent)"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                    />
                  )}
                  <line
                    x1={x1b}
                    y1={y1}
                    x2={x2b}
                    y2={y2}
                    stroke="var(--color-line-strong)"
                    strokeWidth="2"
                  />
                  <line
                    x1={x1a}
                    y1={y1}
                    x2={x2a}
                    y2={y2}
                    stroke="var(--color-accent)"
                    strokeWidth="2"
                    strokeOpacity="0.82"
                  />
                </g>
              );
            })}
          </svg>

          <div className="space-y-6 pl-14">
            {filtered.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article key={item.id} className="relative border border-line bg-panel/85 p-4">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[34px] top-6 h-3 w-3 rounded-full border border-accent bg-canvas"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-[29px] h-px w-[22px] bg-accent/55"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.6rem] text-accent">{item.duration}</span>
                    <span className="mono-label border border-line px-1.5 py-0.5 text-[0.5rem] text-subtle">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-fg">
                    {item.company}
                  </h3>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent/90">
                    {item.designation}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-subtle">{item.outcome}</p>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="mono-label mt-3 inline-flex items-center gap-1.5 text-[0.56rem] text-faint"
                  >
                    <span>{isExpanded ? 'Hide details' : 'Responsibilities'}</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isExpanded && (
                    <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-subtle">
                      {item.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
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
