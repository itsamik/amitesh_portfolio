import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_NODES, type SkillNode } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';

const SECTORS = [
  {
    key: 'Business & Strategy' as const,
    code: '01 · BIZ',
    short: 'BIZ',
    startDeg: 270,
    endDeg: 360,
    rings: [
      { radius: 148, count: 2, pad: 23 },
      { radius: 244, count: 3, pad: 14 },
      { radius: 342, count: 2, pad: 24 },
    ],
  },
  {
    key: 'Operations & Management' as const,
    code: '02 · OPS',
    short: 'OPS',
    startDeg: 0,
    endDeg: 90,
    rings: [
      { radius: 148, count: 2, pad: 23 },
      { radius: 244, count: 3, pad: 14 },
      { radius: 342, count: 2, pad: 24 },
    ],
  },
  {
    key: 'Data & Analytics' as const,
    code: '03 · DATA',
    short: 'DATA',
    startDeg: 90,
    endDeg: 180,
    rings: [
      { radius: 148, count: 2, pad: 23 },
      { radius: 244, count: 3, pad: 14 },
      { radius: 342, count: 2, pad: 24 },
    ],
  },
  {
    key: 'Technology & Digital' as const,
    code: '04 · TECH',
    short: 'TECH',
    startDeg: 180,
    endDeg: 270,
    rings: [
      { radius: 148, count: 2, pad: 23 },
      { radius: 244, count: 3, pad: 14 },
    ],
  },
];

type CategoryKey = (typeof SECTORS)[number]['key'];

const R_HEX = 40;
const OUTER_RING = 408;

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function wedgePath(rInner: number, rOuter: number, startDeg: number, endDeg: number): string {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = rOuter * Math.cos(s);
  const y1 = rOuter * Math.sin(s);
  const x2 = rOuter * Math.cos(e);
  const y2 = rOuter * Math.sin(e);
  const x3 = rInner * Math.cos(e);
  const y3 = rInner * Math.sin(e);
  const x4 = rInner * Math.cos(s);
  const y4 = rInner * Math.sin(s);
  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
    `A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
    'Z',
  ].join(' ');
}

interface PositionedNode {
  node: SkillNode;
  x: number;
  y: number;
  angleDeg: number;
  radius: number;
  sectorKey: CategoryKey;
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'All'>('All');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(null);

  // Compute exact unified circular/radial coordinates for all 26 capabilities
  const positionedNodes = useMemo<PositionedNode[]>(() => {
    const out: PositionedNode[] = [];
    for (const sector of SECTORS) {
      const catNodes = SKILL_NODES.filter((s) => s.category === sector.key);
      let cursor = 0;
      for (const ring of sector.rings) {
        for (let i = 0; i < ring.count; i++) {
          const node = catNodes[cursor++];
          if (!node) continue;
          const span = sector.endDeg - sector.startDeg - 2 * ring.pad;
          const angleDeg =
            sector.startDeg + ring.pad + (ring.count > 1 ? span * (i / (ring.count - 1)) : span / 2);
          const rad = (angleDeg * Math.PI) / 180;
          out.push({
            node,
            x: Math.cos(rad) * ring.radius,
            y: Math.sin(rad) * ring.radius,
            angleDeg,
            radius: ring.radius,
            sectorKey: sector.key,
          });
        }
      }
    }
    return out;
  }, []);

  const displayedSkill = hoveredSkill || activeSkill;
  const activeSectorKey =
    selectedCategory !== 'All' ? selectedCategory : displayedSkill.category;

  return (
    <section
      id="skills"
      className="relative z-10 overflow-x-clip px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="03"
          label="CAPABILITIES"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {SKILL_NODES.length} CAPABILITIES · UNIFIED RADIAL MATRIX
            </span>
          }
        />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="display-lg text-fg"
            >
              Things I bring to the <span className="text-accent">table.</span>
            </motion.h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-subtle md:text-base">
              Four core capability sectors arranged around a single hub — from business
              thinking to analytical execution. Hover or select any hexagonal cell to inspect
              where it has been applied.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              data-cursor="interactive"
              className={`mono-label border px-3 py-2 text-[0.58rem] transition-colors ${
                selectedCategory === 'All'
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line-strong text-subtle hover:border-accent/60 hover:text-fg'
              }`}
            >
              All ({SKILL_NODES.length})
            </button>
            {SECTORS.map((sec) => (
              <button
                key={sec.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(sec.key);
                  const first = SKILL_NODES.find((s) => s.category === sec.key);
                  if (first) setActiveSkill(first);
                }}
                data-cursor="interactive"
                className={`mono-label border px-3 py-2 text-[0.58rem] transition-colors ${
                  selectedCategory === sec.key
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line-strong text-subtle hover:border-accent/60 hover:text-fg'
                }`}
              >
                {sec.short}
              </button>
            ))}
          </div>
        </div>

        {/* Unified Circular/Radial Hexagonal Composition + Sticky Capability Inspector */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(290px,0.75fr)] lg:items-center">
          {/* RADIAL SVG DIAGRAM */}
          <div className="relative mx-auto w-full max-w-[680px]">
            <svg
              viewBox="-495 -495 990 990"
              className="block h-auto w-full select-none overflow-visible"
              role="group"
              aria-label="Circular radial capability matrix"
            >
              <defs>
                <linearGradient id="radialHexIdle" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--hex-top)" />
                  <stop offset="55%" stopColor="var(--hex-mid)" />
                  <stop offset="100%" stopColor="var(--hex-bot)" />
                </linearGradient>
                <linearGradient id="radialHexActive" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="color-mix(in srgb, var(--color-accent) 34%, var(--hex-top))" />
                  <stop offset="100%" stopColor="color-mix(in srgb, var(--color-accent) 12%, var(--hex-bot))" />
                </linearGradient>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
                <filter id="hexActiveGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft ambient radial center halo */}
              <circle cx="0" cy="0" r="190" fill="url(#hubGlow)" />

              {/* 4 Translucent 90° Pie-Wedge Sectors */}
              {SECTORS.map((sec) => {
                const isLit = activeSectorKey === sec.key;
                const isDimmed = selectedCategory !== 'All' && selectedCategory !== sec.key;
                return (
                  <path
                    key={sec.key}
                    d={wedgePath(62, OUTER_RING, sec.startDeg, sec.endDeg)}
                    fill="var(--color-accent)"
                    fillOpacity={isLit ? 0.065 : isDimmed ? 0.008 : 0.018}
                    stroke="var(--color-line)"
                    strokeOpacity={isLit ? 0.55 : 0.25}
                    strokeWidth="0.9"
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Concentric Orbital Guide Rings */}
              {[148, 244, 342].map((r) => (
                <circle
                  key={r}
                  cx="0"
                  cy="0"
                  r={r}
                  fill="none"
                  stroke="var(--color-line-strong)"
                  strokeOpacity="0.38"
                  strokeWidth="0.9"
                  strokeDasharray="3 7"
                />
              ))}

              {/* Outer Perimeter Ring */}
              <circle
                cx="0"
                cy="0"
                r={OUTER_RING}
                fill="none"
                stroke="var(--color-line-strong)"
                strokeOpacity="0.72"
                strokeWidth="1.2"
              />
              <circle
                cx="0"
                cy="0"
                r={OUTER_RING + 14}
                fill="none"
                stroke="var(--color-accent)"
                strokeOpacity="0.16"
                strokeWidth="0.8"
                strokeDasharray="4 10"
              />

              {/* 4 Dividing Radial Spokes */}
              {[0, 90, 180, 270].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={Math.cos(rad) * 62}
                    y1={Math.sin(rad) * 62}
                    x2={Math.cos(rad) * OUTER_RING}
                    y2={Math.sin(rad) * OUTER_RING}
                    stroke="var(--color-line-strong)"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Outer Sector Labels positioned around the perimeter (matches reference) */}
              {SECTORS.map((sec) => {
                const midDeg = (sec.startDeg + sec.endDeg) / 2;
                const rad = (midDeg * Math.PI) / 180;
                const lx = Math.cos(rad) * (OUTER_RING + 44);
                const ly = Math.sin(rad) * (OUTER_RING + 44);
                const isLit = activeSectorKey === sec.key;
                return (
                  <g
                    key={`lbl-${sec.key}`}
                    onClick={() => {
                      setSelectedCategory(selectedCategory === sec.key ? 'All' : sec.key);
                      const first = SKILL_NODES.find((s) => s.category === sec.key);
                      if (first) setActiveSkill(first);
                    }}
                    className="cursor-pointer"
                  >
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isLit ? 'var(--color-accent)' : 'var(--color-subtle)'}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="16"
                      fontWeight={isLit ? '600' : '500'}
                      letterSpacing="2.4"
                      className="transition-colors duration-200"
                    >
                      {sec.code}
                    </text>
                  </g>
                );
              })}

              {/* Subtle connecting radial filaments from center hub to inner nodes */}
              {positionedNodes.map(({ node, x, y, sectorKey }) => {
                const isSelected = displayedSkill.id === node.id;
                const isLitSector = activeSectorKey === sectorKey;
                const isDimmed = selectedCategory !== 'All' && selectedCategory !== sectorKey;
                return (
                  <line
                    key={`link-${node.id}`}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    stroke={isSelected ? 'var(--color-accent)' : 'var(--color-line-strong)'}
                    strokeWidth={isSelected ? 1.5 : 0.7}
                    strokeOpacity={isSelected ? 0.85 : isLitSector ? 0.25 : isDimmed ? 0.04 : 0.12}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* All 26 Capability Hex Cells */}
              {positionedNodes.map(({ node, x, y, sectorKey }) => {
                const isSelected = activeSkill.id === node.id;
                const isHovered = hoveredSkill?.id === node.id;
                const isLitSector = activeSectorKey === sectorKey;
                const isDimmed = selectedCategory !== 'All' && selectedCategory !== sectorKey;
                const lines = node.shortLabel.split('\n');

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.name}: ${node.description}`}
                    onClick={() => setActiveSkill(node)}
                    onMouseEnter={() => setHoveredSkill(node)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setActiveSkill(node)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveSkill(node);
                      }
                    }}
                    data-cursor="interactive"
                    opacity={isDimmed ? 0.25 : 1}
                    className="cursor-pointer outline-none transition-opacity duration-300"
                  >
                    {/* Active/Hover glow outer shell */}
                    <polygon
                      points={hexPoints(x, y, R_HEX)}
                      fill={isSelected || isHovered ? 'url(#radialHexActive)' : 'url(#radialHexIdle)'}
                      stroke={
                        isSelected || isHovered
                          ? 'var(--color-accent)'
                          : isLitSector
                          ? 'var(--color-accent-lo)'
                          : 'var(--hex-stroke)'
                      }
                      strokeWidth={isSelected || isHovered ? '2.4' : '1.2'}
                      filter={isSelected || isHovered ? 'url(#hexActiveGlow)' : undefined}
                      className="transition-all duration-200"
                    />
                    {/* Inner beveled metallic edge */}
                    <polygon
                      points={hexPoints(x, y, R_HEX - 5.5)}
                      fill="none"
                      stroke="var(--color-fg)"
                      strokeOpacity={isSelected || isHovered ? '0.26' : '0.07'}
                      strokeWidth="0.8"
                    />
                    {/* Top vertex micro accent dot on active sector */}
                    {(isSelected || isHovered) && (
                      <circle cx={x} cy={y - R_HEX + 8} r="2.4" fill="var(--color-accent-hi)" />
                    )}
                    {lines.map((line, i) => (
                      <text
                        key={line}
                        x={x}
                        y={y + (lines.length === 1 ? 4 : i === 0 ? -3 : 11)}
                        textAnchor="middle"
                        fill={
                          isSelected || isHovered ? 'var(--color-accent-hi)' : 'var(--color-fg)'
                        }
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight={isSelected || isHovered ? '600' : '500'}
                        letterSpacing="0.02em"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}

              {/* Central Hub Hexagon — AK / 26 */}
              <g
                onClick={() => setSelectedCategory('All')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Reset category spotlight"
              >
                <polygon
                  points={hexPoints(0, 0, 56)}
                  fill="var(--color-panel)"
                  stroke="var(--color-accent)"
                  strokeWidth="2.2"
                  filter="url(#hexActiveGlow)"
                />
                <polygon
                  points={hexPoints(0, 0, 49)}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeOpacity="0.28"
                  strokeWidth="0.8"
                />
                <text
                  x="0"
                  y="-4"
                  textAnchor="middle"
                  fill="var(--color-fg)"
                  fontFamily="Chakra Petch, sans-serif"
                  fontSize="26"
                  fontWeight="700"
                  letterSpacing="2"
                >
                  AK
                </text>
                <text
                  x="0"
                  y="19"
                  textAnchor="middle"
                  fill="var(--color-accent)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  letterSpacing="1.6"
                >
                  {SKILL_NODES.length} SKILLS
                </text>
              </g>
            </svg>

            {/* Compact Floating Hover Readout inside Diagram Corner (Desktop) */}
            <AnimatePresence>
              {hoveredSkill && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="pointer-events-none absolute bottom-3 left-3 hidden border border-accent/70 bg-panel/95 px-3.5 py-2.5 backdrop-blur-md md:block"
                >
                  <div className="mono-label text-[0.52rem] text-accent">
                    {hoveredSkill.clusterCode} · {hoveredSkill.category}
                  </div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-fg">
                    {hoveredSkill.name}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Editorial Capability Inspector */}
          <div className="border border-accent/60 bg-panel p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="mono-label text-[0.58rem] text-accent">
                CAPABILITY INSPECTOR
              </span>
              <span className="mono-label text-[0.55rem] text-faint">
                {displayedSkill.clusterCode}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={displayedSkill.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-5 space-y-5"
              >
                <div>
                  <span className="mono-label text-[0.56rem] text-faint">
                    {displayedSkill.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-fg">
                    {displayedSkill.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-subtle">
                  {displayedSkill.description}
                </p>

                <div className="border-t border-line pt-4">
                  <div className="mono-label text-[0.56rem] text-accent">
                    WHERE I&apos;VE APPLIED THIS
                  </div>
                  <p className="mt-2 text-sm text-fg/90">{displayedSkill.appliedIn}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick clickable list for the active sector (great on touch & keyboard) */}
            <div className="mt-7 border-t border-line pt-4">
              <div className="mono-label mb-3 text-[0.55rem] text-faint">
                IN {displayedSkill.clusterCode}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SKILL_NODES.filter((s) => s.category === displayedSkill.category).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSkill(s)}
                    data-cursor="interactive"
                    className={`mono-label px-2.5 py-1 text-[0.52rem] transition-colors ${
                      s.id === activeSkill.id
                        ? 'bg-accent text-on-accent'
                        : 'border border-line text-subtle hover:border-accent/50 hover:text-fg'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
