import { useState, useEffect } from 'react'
import { experienceData, calculateMonthsElapsed, calculateExperience } from './GrowthGardenData'

const DUR = '10s'

const GrowthGarden = () => {
  const [hoveredBranch, setHoveredBranch] = useState(null)
  const [experience, setExperience] = useState(calculateExperience)
  const totalMonths = calculateMonthsElapsed()

  useEffect(() => {
    const interval = setInterval(() => {
      setExperience(calculateExperience())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const canopyScale = Math.min(1, 0.7 + totalMonths * 0.02)

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: '220px', height: '260px' }}>
        <svg
          viewBox="0 0 240 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* ── Ground shadow ── */}
          <ellipse cx="120" cy="285" rx="0" ry="4" fill="#d6d3d1" opacity="0.5">
            <animate
              attributeName="rx"
              values="0;0;50;50;0;0"
              keyTimes="0;0.02;0.12;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </ellipse>

          {/* ── Roots ── */}
          <g opacity="0">
            <animate
              attributeName="opacity"
              values="0;0;0.5;0.5;0;0"
              keyTimes="0;0.02;0.1;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <line x1="120" y1="280" x2="100" y2="292" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="120" y1="280" x2="140" y2="290" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
            <line x1="120" y1="282" x2="110" y2="295" stroke="#78716c" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* ── Trunk (thick, tapered) ── */}
          <path d="M120 280 L120 280 L120 280 L120 280 Z" fill="#8B7355">
            <animate
              attributeName="d"
              values="M108 280 L132 280 L132 280 L108 280 Z;M108 280 L132 280 L132 280 L108 280 Z;M108 280 L132 280 L126 155 L114 155 Z;M108 280 L132 280 L126 155 L114 155 Z;M108 280 L132 280 L132 280 L108 280 Z;M108 280 L132 280 L132 280 L108 280 Z"
              keyTimes="0;0.04;0.22;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </path>

          {/* Trunk bark texture */}
          <g opacity="0">
            <animate
              attributeName="opacity"
              values="0;0;0.45;0.45;0;0"
              keyTimes="0;0.2;0.26;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <line x1="118" y1="270" x2="117" y2="245" stroke="#6d5a3a" strokeWidth="0.8" />
            <line x1="124" y1="260" x2="125" y2="230" stroke="#6d5a3a" strokeWidth="0.6" />
            <line x1="120" y1="240" x2="119" y2="210" stroke="#6d5a3a" strokeWidth="0.5" />
            <line x1="115" y1="230" x2="116" y2="200" stroke="#7a6844" strokeWidth="0.4" />
            <line x1="127" y1="250" x2="126" y2="220" stroke="#7a6844" strokeWidth="0.5" />
          </g>

          {/* ── Left branch (Corporate — thickest) ── */}
          <line
            x1="120" y1="210" x2="120" y2="210"
            stroke="#8B7355" strokeWidth="5" strokeLinecap="round"
            onMouseEnter={() => setHoveredBranch('corporate')}
            onMouseLeave={() => setHoveredBranch(null)}
            style={{ cursor: 'pointer' }}
          >
            <animate
              attributeName="x2"
              values="120;120;65;65;120;120"
              keyTimes="0;0.22;0.32;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y2"
              values="210;210;185;185;210;210"
              keyTimes="0;0.22;0.32;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </line>

          {/* ── Right branch (Open Source) ── */}
          <line
            x1="120" y1="195" x2="120" y2="195"
            stroke="#8B7355" strokeWidth="4" strokeLinecap="round"
            onMouseEnter={() => setHoveredBranch('opensource')}
            onMouseLeave={() => setHoveredBranch(null)}
            style={{ cursor: 'pointer' }}
          >
            <animate
              attributeName="x2"
              values="120;120;175;175;120;120"
              keyTimes="0;0.25;0.35;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y2"
              values="195;195;170;170;195;195"
              keyTimes="0;0.25;0.35;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </line>

          {/* ── Lower-right branch (Freelance) ── */}
          <line
            x1="120" y1="235" x2="120" y2="235"
            stroke="#8B7355" strokeWidth="3.5" strokeLinecap="round"
            onMouseEnter={() => setHoveredBranch('freelance')}
            onMouseLeave={() => setHoveredBranch(null)}
            style={{ cursor: 'pointer' }}
          >
            <animate
              attributeName="x2"
              values="120;120;160;160;120;120"
              keyTimes="0;0.24;0.33;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y2"
              values="235;235;218;218;235;235"
              keyTimes="0;0.24;0.33;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </line>

          {/* ── Small left twig ── */}
          <line
            x1="120" y1="240" x2="120" y2="240"
            stroke="#8B7355" strokeWidth="2" strokeLinecap="round"
          >
            <animate
              attributeName="x2"
              values="120;120;95;95;120;120"
              keyTimes="0;0.26;0.34;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
            <animate
              attributeName="y2"
              values="240;240;230;230;240;240"
              keyTimes="0;0.26;0.34;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />
          </line>

          {/* ── Dense canopy ── */}
          <g
            opacity="0"
            transform={`translate(120, 130) scale(${canopyScale})`}
          >
            <animateTransform
              attributeName="transform"
              type="translate"
              from="120 130"
              to="120 130"
              dur="0.1s"
              fill="freeze"
            />
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.3;0.45;0.72;0.82;1"
              dur={DUR}
              repeatCount="indefinite"
            />

            {/* Deep layer */}
            <ellipse cx="0" cy="5" rx="62" ry="55" fill="#15803d" opacity="0.95" />
            {/* Main green mass */}
            <ellipse cx="-8" cy="0" rx="58" ry="50" fill="#16a34a" opacity="0.95" />
            <ellipse cx="8" cy="2" rx="55" ry="48" fill="#22c55e" opacity="0.9" />
            {/* Side clusters */}
            <ellipse cx="-35" cy="12" rx="32" ry="30" fill="#4ade80" opacity="0.85" />
            <ellipse cx="35" cy="12" rx="32" ry="30" fill="#4ade80" opacity="0.85" />
            {/* Top bump */}
            <ellipse cx="0" cy="-28" rx="28" ry="25" fill="#16a34a" opacity="0.9" />
            <ellipse cx="-18" cy="-18" rx="22" ry="20" fill="#22c55e" opacity="0.8" />
            <ellipse cx="18" cy="-15" rx="20" ry="18" fill="#22c55e" opacity="0.75" />
            {/* Light highlights */}
            <ellipse cx="-12" cy="-8" rx="18" ry="14" fill="#86efac" opacity="0.35" />
            <ellipse cx="22" cy="8" rx="15" ry="12" fill="#86efac" opacity="0.3" />
            <ellipse cx="-30" cy="5" rx="10" ry="10" fill="#bbf7d0" opacity="0.2" />
            <ellipse cx="0" cy="18" rx="20" ry="10" fill="#166534" opacity="0.3" />

            {/* Milestone dots */}
            {experienceData.map((branch, bi) =>
              branch.milestones.map((m, mi) => {
                const angle = (bi * 120 + mi * 40 + 15) % 360
                const r = 15 + mi * 12
                const cx = Math.cos((angle * Math.PI) / 180) * r
                const cy = Math.sin((angle * Math.PI) / 180) * (r * 0.65)
                return (
                  <circle
                    key={m.id}
                    cx={cx}
                    cy={cy}
                    r="3.5"
                    fill={m.vibrancy > 0.8 ? '#ffffff' : '#dcfce7'}
                    opacity="0"
                    style={{ cursor: 'pointer' }}
                  >
                    <animate
                      attributeName="opacity"
                      values={`0;0;0.9;0.9;0;0`}
                      keyTimes="0;0.45;0.55;0.72;0.82;1"
                      dur={DUR}
                      repeatCount="indefinite"
                    />
                    <title>{m.title}</title>
                  </circle>
                )
              })
            )}
          </g>
        </svg>

        {/* Branch tooltips */}
        {hoveredBranch && (
          <div
            className="absolute bg-gray-900 text-white px-3 py-2 rounded-lg text-[10px] shadow-lg z-20 whitespace-nowrap pointer-events-none"
            style={{
              left: hoveredBranch === 'corporate' ? '5px' : '150px',
              top: hoveredBranch === 'freelance' ? '200px' : '165px',
            }}
          >
            <p className="font-semibold">
              {experienceData.find((b) => b.id === hoveredBranch)?.label}
            </p>
            <p className="text-gray-400">
              {experienceData.find((b) => b.id === hoveredBranch)?.milestones.length} milestones
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default GrowthGarden
