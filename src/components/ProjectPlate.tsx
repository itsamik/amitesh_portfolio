import type { ProjectItem } from '../data/portfolioData';

interface ProjectPlateProps {
  theme: ProjectItem['visualTheme'];
  accent: string;
}

export function ProjectPlate({ theme, accent }: ProjectPlateProps) {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-line bg-[#0f110d] sm:h-48">
      {/* Subtle radial glow tuned per project */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(80% 70% at 75% 25%, ${accent}33 0%, transparent 65%), linear-gradient(135deg, #10120e 0%, #191d15 100%)`,
        }}
      />

      {/* Distinct art-directed editorial graphic per project */}
      <svg
        viewBox="0 0 420 200"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        {theme === 'thynaa' && (
          <>
            {/* Organic concentric growth contours — 300+ families / 0->1 */}
            {[36, 62, 88, 114, 140].map((r, i) => (
              <circle
                key={r}
                cx="310"
                cy="115"
                r={r}
                fill="none"
                stroke={accent}
                strokeOpacity={0.18 + i * 0.08}
                strokeWidth="1"
                strokeDasharray={i % 2 === 0 ? '4 5' : undefined}
              />
            ))}
            <circle cx="310" cy="115" r="9" fill={accent} />
            <path
              d="M36 160 C105 148, 142 98, 206 94 C258 91, 286 112, 310 115"
              fill="none"
              stroke={accent}
              strokeWidth="1.8"
            />
            {[
              [36, 160],
              [125, 118],
              [206, 94],
              [310, 115],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#f4f1ea" />
            ))}
            <text
              x="28"
              y="48"
              fill="#f4f1ea"
              fillOpacity="0.12"
              fontFamily="Chakra Petch, sans-serif"
              fontSize="44"
              fontWeight="700"
            >
              0 → 1
            </text>
            <text
              x="28"
              y="180"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              300+ FAMILIES · PILOT COHORT
            </text>
          </>
        )}

        {theme === 'iskcon' && (
          <>
            {/* Architectural accommodation grid — 630+ rooms */}
            <g opacity="0.8">
              {Array.from({ length: 12 }).map((_, col) =>
                Array.from({ length: 5 }).map((_, row) => {
                  const active = (col * 3 + row) % 5 !== 0;
                  return (
                    <rect
                      key={`${col}-${row}`}
                      x={26 + col * 31}
                      y={32 + row * 22}
                      width="24"
                      height="15"
                      fill={active ? accent : 'transparent'}
                      fillOpacity={active ? 0.14 + ((col + row) % 4) * 0.12 : 0}
                      stroke={accent}
                      strokeOpacity="0.32"
                      strokeWidth="0.8"
                    />
                  );
                })
              )}
            </g>
            {/* Resolution drop arrow */}
            <path
              d="M28 164 L165 164 L245 178 L385 178"
              fill="none"
              stroke={accent}
              strokeWidth="1.5"
            />
            <text
              x="28"
              y="156"
              fill="#f4f1ea"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="1.6"
            >
              COMPLAINTS: 150+ → ~20 / DAY
            </text>
          </>
        )}

        {theme === 'scaler' && (
          <>
            {/* Publishing pipeline lanes — 400+ modules, -25% time */}
            {[54, 90, 126].map((y, idx) => (
              <g key={y}>
                <line
                  x1="28"
                  y1={y}
                  x2="392"
                  y2={y}
                  stroke="#393f32"
                  strokeWidth="1"
                />
                <rect
                  x={28 + idx * 42}
                  y={y - 10}
                  width={120 + idx * 28}
                  height="20"
                  fill={accent}
                  fillOpacity={0.18 + idx * 0.1}
                  stroke={accent}
                  strokeOpacity="0.6"
                />
                <circle cx={380} cy={y} r="3.5" fill={idx === 2 ? '#f4f1ea' : accent} />
              </g>
            ))}
            <text
              x="28"
              y="174"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              400+ MODULES · −25% REVIEW TIME
            </text>
            <text
              x="392"
              y="34"
              textAnchor="end"
              fill="#f4f1ea"
              fillOpacity="0.22"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              letterSpacing="2"
            >
              QA · SEO · PUBLISH
            </text>
          </>
        )}

        {theme === 'google' && (
          <>
            {/* Search intent evaluation bars & signal rings */}
            <circle cx="96" cy="96" r="42" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="96" cy="96" r="24" fill="none" stroke={accent} strokeDasharray="3 4" strokeOpacity="0.55" />
            <line x1="126" y1="126" x2="152" y2="152" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
            {[
              { y: 54, w: 185 },
              { y: 78, w: 150 },
              { y: 102, w: 198 },
              { y: 126, w: 132 },
            ].map((bar, i) => (
              <g key={bar.y}>
                <rect x="184" y={bar.y} width={bar.w} height="10" fill={accent} fillOpacity={0.22 + i * 0.12} />
                <rect x="184" y={bar.y} width="4" height="10" fill={accent} />
              </g>
            ))}
            <text
              x="28"
              y="178"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              300+ NOTES · #3 FASTEST
            </text>
          </>
        )}

        {theme === 'trainity' && (
          <>
            {/* Crisp editorial BI telemetry chart */}
            {[46, 82, 118, 154].map((y) => (
              <line key={y} x1="28" y1={y} x2="392" y2={y} stroke="#282c23" strokeWidth="1" />
            ))}
            {[38, 62, 54, 88, 76, 108, 94, 126].map((h, i) => (
              <rect
                key={i}
                x={42 + i * 42}
                y={154 - h}
                width="20"
                height={h}
                fill={accent}
                fillOpacity={0.18 + (i % 3) * 0.16}
                stroke={accent}
                strokeOpacity="0.45"
              />
            ))}
            <polyline
              points="52,112 94,94 136,102 178,68 220,76 262,48 304,58 346,32"
              fill="none"
              stroke="#f4f1ea"
              strokeWidth="1.6"
            />
            <text
              x="28"
              y="180"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              20+ DATASETS · 8 DASHBOARDS · 97%
            </text>
          </>
        )}

        {theme === 'handloom' && (
          <>
            {/* Woven textile warp & weft geometric motif */}
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={28 + i * 28}
                y1="24"
                x2={28 + i * 28}
                y2="148"
                stroke={accent}
                strokeOpacity={i % 2 === 0 ? 0.25 : 0.1}
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="28"
                y1={36 + i * 20}
                x2="392"
                y2={36 + i * 20}
                stroke="#f4f1ea"
                strokeOpacity={i % 2 === 0 ? 0.22 : 0.08}
                strokeWidth="1"
              />
            ))}
            <rect
              x="210"
              y="56"
              width="148"
              height="60"
              fill="#0f110d"
              fillOpacity="0.82"
              stroke={accent}
              strokeWidth="1"
            />
            <text
              x="284"
              y="91"
              textAnchor="middle"
              fill={accent}
              fontFamily="Chakra Petch, sans-serif"
              fontSize="24"
              fontWeight="600"
            >
              600+ SKUs
            </text>
            <text
              x="28"
              y="178"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              ~25% GROWTH · 21–35D CYCLE
            </text>
          </>
        )}

        {theme === 'bequirky' && (
          <>
            {/* Dual-channel Online + Offline revenue burst */}
            <polygon
              points="115,38 188,78 188,138 115,164 42,138 42,78"
              fill={accent}
              fillOpacity="0.1"
              stroke={accent}
              strokeWidth="1.2"
            />
            <text
              x="115"
              y="108"
              textAnchor="middle"
              fill="#f4f1ea"
              fontFamily="Chakra Petch, sans-serif"
              fontSize="22"
              fontWeight="600"
            >
              ₹2L+
            </text>
            <text
              x="115"
              y="126"
              textAnchor="middle"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
              letterSpacing="1.6"
            >
              TOTAL REV
            </text>
            <rect
              x="228"
              y="62"
              width="154"
              height="74"
              fill={accent}
              fillOpacity="0.1"
              stroke={accent}
              strokeDasharray="4 4"
            />
            <text
              x="305"
              y="96"
              textAnchor="middle"
              fill="#f4f1ea"
              fontFamily="Chakra Petch, sans-serif"
              fontSize="20"
              fontWeight="600"
            >
              ₹40K+
            </text>
            <text
              x="305"
              y="116"
              textAnchor="middle"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
              letterSpacing="1.6"
            >
              1-DAY MELA
            </text>
            <text
              x="28"
              y="182"
              fill={accent}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              letterSpacing="2"
            >
              8-MEMBER FOUNDING TEAM
            </text>
          </>
        )}
      </svg>

      {/* Subtle scanlines echoing reference project previews */}
      <div className="plate-scan pointer-events-none absolute inset-0 z-20" />
    </div>
  );
}
