import React, { useState, useEffect } from 'react'

const CODE_LINES = [
  'const fenil = {',
  '  role: "Python Backend & Full Stack Developer",',
  '  stack: ["Python", "Django", "React", "PostgreSQL"],',
  '  built: ["CMHP ERP", "HRMS", "AI Leads Generation"],',
  '  status: "open to work",',
  '};',
]
const FULL_CODE = CODE_LINES.join('\n')

/**
 * Lightweight layered SVG/CSS fallback scene used on mobile (<768px),
 * reduced-motion, low-power devices, no-WebGL, and during lazy 3D chunk loading.
 */
export function DeveloperDeskFallback({
  isDark = false,
  lampOn = true,
  steamBurstCount = 0,
  reducedMotion = false,
  dollyActive = false,
  onClickLaptop,
  onClickSkills,
  onClickLamp,
  onClickMug,
}) {
  const [typedLen, setTypedLen] = useState(() => (reducedMotion ? FULL_CODE.length : 18))
  const [hoveredItem, setHoveredItem] = useState(null)

  useEffect(() => {
    if (reducedMotion) {
      setTypedLen(FULL_CODE.length)
      return
    }
    const timer = window.setInterval(() => {
      setTypedLen((prev) => (prev >= FULL_CODE.length + 14 ? 0 : prev + 1))
    }, 55)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const visibleCode = FULL_CODE.slice(0, Math.min(typedLen, FULL_CODE.length))
  const wallBg = isDark ? '#0E1424' : '#EDF2FD'
  const wallAccent = isDark ? '#161E33' : '#DDE3EF'
  const woodTop = isDark ? '#4E392C' : '#B98A63'
  const woodEdge = isDark ? '#35261D' : '#8D6442'

  return (
    <div
      className={`relative w-full h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] rounded-[28px] overflow-hidden border border-border transition-transform duration-500 ${
        dollyActive ? 'scale-105' : 'scale-100'
      }`}
      style={{ backgroundColor: wallBg }}
      aria-hidden="true"
    >
      {/* Subtle Room Wall Backdrop */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: lampOn
            ? `radial-gradient(circle at 76% 32%, rgba(255, 107, 74, ${
                isDark ? '0.24' : '0.16'
              }), transparent 58%)`
            : `radial-gradient(circle at 28% 28%, rgba(37, 83, 230, ${
                isDark ? '0.14' : '0.10'
              }), transparent 60%)`,
        }}
      />

      {/* SVG Scene */}
      <svg
        viewBox="0 0 640 440"
        className="relative z-10 w-full h-full object-contain select-none"
      >
        {/* Wall panel trim */}
        <rect x="0" y="0" width="640" height="310" fill="none" />
        <rect x="44" y="66" width="190" height="10" rx="5" fill={woodEdge} />
        <rect x="44" y="62" width="190" height="6" rx="3" fill={woodTop} />

        {/* Wall Shelf Books */}
        <rect x="62" y="24" width="18" height="38" rx="3" fill="#2553E6" />
        <rect x="83" y="29" width="15" height="33" rx="3" fill="#FF6B4A" />
        <rect x="101" y="21" width="20" height="41" rx="3" fill="#6B8CFF" />
        <rect x="125" y="34" width="14" height="28" rx="3" fill={wallAccent} stroke={woodEdge} />

        {/* Wall Sticky Notes */}
        <g transform="translate(262 66) rotate(-3)">
          <rect width="58" height="42" rx="4" fill="#FFFFFF" stroke="#C6D0E4" />
          <text x="29" y="25" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#131A2B">
            REST APIs
          </text>
        </g>
        <g transform="translate(332 58) rotate(2)">
          <rect width="52" height="40" rx="4" fill="#FFE8E2" stroke="#FF6B4A" />
          <text x="26" y="24" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#131A2B">
            Django
          </text>
        </g>
        <g transform="translate(396 70) rotate(-2)">
          <rect width="48" height="38" rx="4" fill="#E8EEFD" stroke="#2553E6" />
          <text x="24" y="23" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#1B42C4">
            RBAC
          </text>
        </g>

        {/* Wooden Desk */}
        <rect x="28" y="302" width="584" height="22" rx="8" fill={woodTop} />
        <rect x="28" y="320" width="584" height="10" rx="4" fill={woodEdge} />
        <rect x="64" y="330" width="18" height="110" fill={woodEdge} />
        <rect x="558" y="330" width="18" height="110" fill={woodEdge} />

        {/* Potted Plant (left) */}
        <g transform="translate(56 218)">
          <path d="M12 46 L48 46 L42 84 L18 84 Z" fill="#C26430" />
          <rect x="10" y="42" width="40" height="8" rx="4" fill="#D97843" />
          <g className={reducedMotion ? '' : 'origin-bottom animate-[pulse_4s_ease-in-out_infinite]'}>
            <ellipse cx="30" cy="24" rx="10" ry="20" fill="#236F63" transform="rotate(-22 30 42)" />
            <ellipse cx="30" cy="22" rx="9" ry="22" fill="#3FA493" transform="rotate(8 30 42)" />
            <ellipse cx="30" cy="26" rx="10" ry="18" fill="#1E5C52" transform="rotate(28 30 42)" />
          </g>
        </g>

        {/* Stacked 3 Books + Special Skills Book (interactive) */}
        <g
          onClick={onClickSkills}
          onMouseEnter={() => setHoveredItem('skills')}
          onMouseLeave={() => setHoveredItem(null)}
          className="cursor-pointer"
        >
          {/* 3 flat stacked books */}
          <rect x="118" y="286" width="84" height="16" rx="4" fill="#DDE3EF" />
          <rect x="122" y="270" width="76" height="16" rx="4" fill="#FF6B4A" />
          <rect x="116" y="254" width="88" height="16" rx="4" fill="#26304A" />

          {/* Special upright/tilted Skills hardcover book */}
          <g transform="translate(132 192) rotate(-7)">
            <rect
              width="66"
              height="64"
              rx="6"
              fill="#2553E6"
              stroke={hoveredItem === 'skills' ? '#6B8CFF' : '#183699'}
              strokeWidth={hoveredItem === 'skills' ? '3' : '1.5'}
            />
            <text x="33" y="29" textAnchor="middle" fontSize="13" fontWeight="800" fill="#F6F8FC" fontFamily="sans-serif">
              Skills
            </text>
            <text x="33" y="45" textAnchor="middle" fontSize="7.5" fontStyle="italic" fill="#F6F8FC" fontFamily="Georgia, serif">
              Fenil Rami
            </text>
          </g>
        </g>

        {/* Open Laptop (interactive -> Projects) */}
        <g
          onClick={onClickLaptop}
          onMouseEnter={() => setHoveredItem('laptop')}
          onMouseLeave={() => setHoveredItem(null)}
          className="cursor-pointer"
        >
          {/* Screen Lid */}
          <rect
            x="224"
            y="148"
            width="212"
            height="136"
            rx="10"
            fill={isDark ? '#161E33' : '#131A2B'}
            stroke={hoveredItem === 'laptop' ? '#6B8CFF' : '#26304A'}
            strokeWidth={hoveredItem === 'laptop' ? '3' : '1.5'}
          />
          {/* Screen Display */}
          <rect
            x="234"
            y="158"
            width="192"
            height="114"
            rx="6"
            fill={isDark ? '#0B101D' : '#10172A'}
          />
          {/* Small sticky note on laptop corner */}
          <rect x="414" y="162" width="34" height="24" rx="3" fill="#FFE8E2" transform="rotate(6 414 162)" />

          {/* Code Snippet rendered inside foreignObject */}
          <foreignObject x="242" y="165" width="178" height="102">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '7.6px',
                lineHeight: 1.45,
                color: '#8FA9FF',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {visibleCode}
              <span
                style={{
                  display: 'inline-block',
                  width: '5px',
                  height: '9px',
                  marginLeft: '1px',
                  backgroundColor: '#FF8466',
                  verticalAlign: 'middle',
                }}
              />
            </div>
          </foreignObject>

          {/* Laptop Base */}
          <path d="M210 284 L450 284 L468 302 L192 302 Z" fill={isDark ? '#2A3140' : '#CBD5E1'} />
          <rect x="296" y="289" width="68" height="6" rx="3" fill={isDark ? '#181D27' : '#94A3B8'} />
        </g>

        {/* Mug (interactive -> steam puff) */}
        <g
          onClick={onClickMug}
          onMouseEnter={() => setHoveredItem('mug')}
          onMouseLeave={() => setHoveredItem(null)}
          className="cursor-pointer"
          transform="translate(468 258)"
        >
          {/* Steam puffs */}
          {!reducedMotion && (
            <g className="animate-pulse" opacity={steamBurstCount > 0 ? '0.95' : '0.6'}>
              <path d="M12 -4 C8 -14, 18 -20, 14 -30" stroke="#EDF1FA" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M24 -6 C20 -18, 30 -24, 24 -36" stroke="#FF8466" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
          )}
          <rect
            x="2"
            y="6"
            width="34"
            height="38"
            rx="6"
            fill="#F6F8FC"
            stroke={hoveredItem === 'mug' ? '#FF6B4A' : '#DDE3EF'}
            strokeWidth={hoveredItem === 'mug' ? '2.5' : '1.5'}
          />
          <path d="M36 14 C46 14, 46 34, 36 34" stroke="#F6F8FC" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>

        {/* Desk Lamp (interactive -> toggle on/off) */}
        <g
          onClick={onClickLamp}
          onMouseEnter={() => setHoveredItem('lamp')}
          onMouseLeave={() => setHoveredItem(null)}
          className="cursor-pointer"
        >
          {/* Lamp cone glow */}
          {lampOn && (
            <polygon
              points="526,158 430,302 606,302"
              fill="rgba(255, 132, 102, 0.14)"
            />
          )}
          {/* Base */}
          <ellipse cx="556" cy="296" rx="34" ry="8" fill={isDark ? '#1D2742' : '#33415C'} />
          {/* Arm */}
          <path
            d="M556 294 L574 202 L536 144"
            stroke={hoveredItem === 'lamp' ? '#FF8466' : '#56607A'}
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Shade */}
          <path
            d="M510 156 L558 134 L544 176 Z"
            fill={isDark ? '#161E33' : '#2553E6'}
            stroke={hoveredItem === 'lamp' ? '#FF6B4A' : 'none'}
            strokeWidth="2"
          />
          <circle cx="526" cy="160" r="8" fill={lampOn ? '#FF8466' : '#56607A'} />
        </g>
      </svg>

      {/* Interactive Hover Tooltips */}
      {hoveredItem && (
        <div className="pointer-events-none absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-surface/95 border border-border text-xs font-mono font-medium text-text shadow-sm">
          {hoveredItem === 'laptop' && 'Projects'}
          {hoveredItem === 'skills' && 'Open Skills Book'}
          {hoveredItem === 'lamp' && (lampOn ? 'Lamp: On (Click to toggle)' : 'Lamp: Off (Click to toggle)')}
          {hoveredItem === 'mug' && 'Warm Mug'}
        </div>
      )}

      {/* Subtle left-edge fade mask for desktop alignment */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-16 z-20"
        style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }}
      />
    </div>
  )
}
