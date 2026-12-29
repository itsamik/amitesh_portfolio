import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_NODES, type SkillNode } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';

const CATEGORIES = [
  { key: 'Business & Strategy', code: '01 · BIZ' },
  { key: 'Operations & Management', code: '02 · OPS' },
  { key: 'Data & Analytics', code: '03 · DATA' },
  { key: 'Technology & Digital', code: '04 · TECH' },
] as const;

type CategoryKey = (typeof CATEGORIES)[number]['key'];

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 30) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'All'>('All');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);

  const clusters = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      ...cat,
      nodes: SKILL_NODES.filter((s) => s.category === cat.key),
    }));
  }, []);

  const visibleClusters =
    selectedCategory === 'All'
      ? clusters
      : clusters.filter((c) => c.key === selectedCategory);

  return (
    <section
      id="skills"
      className="relative z-10 px-6 py-24 md:px-10 md:py-36 lg:pl-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel
          number="03"
          label="CAPABILITIES"
          rightSlot={
            <span className="mono-label text-[0.6rem] text-faint">
              {SKILL_NODES.length} VERIFIED CAPABILITIES · NO ARBITRARY SCORES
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
              From business thinking to analytical execution, a combination of skills built
              through experience and continuous learning. Select any cell to inspect where it
              has been applied.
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
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.key);
                  const first = SKILL_NODES.find((s) => s.category === cat.key);
                  if (first) setActiveSkill(first);
                }}
                data-cursor="interactive"
                className={`mono-label border px-3 py-2 text-[0.58rem] transition-colors ${
                  selectedCategory === cat.key
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line-strong text-subtle hover:border-accent/60 hover:text-fg'
                }`}
              >
                {cat.code.split(' · ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Layout: Hexagonal Clusters + Editorial Skill Inspector */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.85fr)] lg:items-start">
          {/* Interactive SVG Hexagonal Honeycomb Clusters */}
          <div className="grid gap-6 sm:grid-cols-2">
            {visibleClusters.map((cluster, clusterIdx) => {
              const gradId = `hexGrad-${clusterIdx}`;
              return (
              <div
                key={cluster.key}
                className="relative border border-line bg-panel/60 p-5"
              >
                <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-accent">
                    {cluster.code}
                  </span>
                  <span className="mono-label text-[0.55rem] text-faint">
                    {cluster.key}
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 265"
                  className="mx-auto block w-full max-w-[320px] select-none"
                  role="group"
                  aria-label={`${cluster.key} skills`}
                >
                  <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="var(--hex-top)" />
                      <stop offset="55%" stopColor="var(--hex-mid)" />
                      <stop offset="100%" stopColor="var(--hex-bot)" />
                    </linearGradient>
                  </defs>

                  {cluster.nodes.map((node) => {
                    const hexR = 44;
                    const horiz = Math.sqrt(3) * hexR + 6;
                    const vert = 1.5 * hexR + 6;
                    const cx = 62 + node.q * horiz + (node.r % 2 === 1 ? horiz / 2 : 0);
                    const cy = 54 + node.r * vert;
                    const isSelected = activeSkill.id === node.id;
                    const isSameCluster = activeSkill.category === node.category;
                    const lines = node.shortLabel.split('\n');

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.name}: ${node.description}`}
                        onClick={() => setActiveSkill(node)}
                        onMouseEnter={() => setActiveSkill(node)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveSkill(node);
                          }
                        }}
                        data-cursor="interactive"
                        className="cursor-pointer outline-none"
                      >
                        <polygon
                          points={hexPoints(cx, cy, hexR)}
                          fill={
                            isSelected
                              ? 'color-mix(in srgb, var(--color-accent) 22%, var(--hex-top))'
                              : `url(#${gradId})`
                          }
                          stroke={
                            isSelected
                              ? 'var(--color-accent)'
                              : isSameCluster
                              ? 'var(--color-accent-lo)'
                              : 'var(--hex-stroke)'
                          }
                          strokeWidth={isSelected ? '2' : '1.1'}
                          className="transition-all duration-200"
                        />
                        {/* Subtle inner bevel highlight */}
                        <polygon
                          points={hexPoints(cx, cy, hexR - 5)}
                          fill="none"
                          stroke="var(--color-fg)"
                          strokeOpacity={isSelected ? '0.18' : '0.05'}
                          strokeWidth="0.7"
                        />
                        {lines.map((line, i) => (
                          <text
                            key={line}
                            x={cx}
                            y={cy + (lines.length === 1 ? 4 : i === 0 ? -3 : 12)}
                            textAnchor="middle"
                            fill={isSelected ? 'var(--color-accent-hi)' : 'var(--color-fg)'}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="9.5"
                            fontWeight={isSelected ? '600' : '500'}
                            letterSpacing="0.02em"
                          >
                            {line}
                          </text>
                        ))}
                      </g>
                    );
                  })}
                </svg>
              </div>
              );
            })}
          </div>

          {/* Sticky Editorial Inspector Panel */}
          <div className="border border-accent/60 bg-panel p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="mono-label text-[0.58rem] text-accent">
                CAPABILITY INSPECTOR
              </span>
              <span className="mono-label text-[0.55rem] text-faint">
                {activeSkill.clusterCode}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="mt-5 space-y-5"
              >
                <div>
                  <span className="mono-label text-[0.56rem] text-faint">
                    {activeSkill.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-fg">
                    {activeSkill.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-subtle">
                  {activeSkill.description}
                </p>

                <div className="border-t border-line pt-4">
                  <div className="mono-label text-[0.56rem] text-accent">
                    WHERE I&apos;VE APPLIED THIS
                  </div>
                  <p className="mt-2 text-sm text-fg/90">{activeSkill.appliedIn}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick skill index list for mobile/keyboard discoverability */}
            <div className="mt-7 border-t border-line pt-4">
              <div className="mono-label mb-3 text-[0.55rem] text-faint">
                IN THIS CATEGORY
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SKILL_NODES.filter((s) => s.category === activeSkill.category).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSkill(s)}
                    data-cursor="interactive"
                    className={`mono-label px-2 py-1 text-[0.52rem] transition-colors ${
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
