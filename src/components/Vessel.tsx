import { useId } from 'react'

/**
 * A drawn flacon, tinted per product. It is an illustration, not a photograph
 * of a real bottle, and is labelled as such wherever it appears.
 */
export default function Vessel({
  tint,
  numeral,
  className,
  title,
}: {
  tint: string
  numeral: string
  className?: string
  title?: string
}) {
  const id = useId().replace(/:/g, '')
  const glass = `glass-${id}`
  const liquid = `liquid-${id}`
  const brass = `brass-${id}`
  const glow = `glow-${id}`

  return (
    <svg
      className={className}
      viewBox="0 0 240 320"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <radialGradient id={glow} cx="50%" cy="58%" r="55%">
          <stop offset="0%" stopColor={tint} stopOpacity="0.38" />
          <stop offset="100%" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={glass} x1="0" x2="1">
          <stop offset="0%" stopColor="#1a1519" />
          <stop offset="18%" stopColor="#2c2429" />
          <stop offset="50%" stopColor="#141015" />
          <stop offset="84%" stopColor="#2a2227" />
          <stop offset="100%" stopColor="#110d11" />
        </linearGradient>
        <linearGradient id={liquid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={tint} stopOpacity="0.55" />
          <stop offset="100%" stopColor={tint} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={brass} x1="0" x2="1">
          <stop offset="0%" stopColor="#5e4c34" />
          <stop offset="35%" stopColor="#c9ae80" />
          <stop offset="60%" stopColor="#9a805d" />
          <stop offset="100%" stopColor="#4a3b29" />
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="200" rx="118" ry="120" fill={`url(#${glow})`} />
      <ellipse cx="120" cy="296" rx="70" ry="7" fill="#000" opacity="0.55" />

      {/* cap */}
      <rect x="96" y="38" width="48" height="52" rx="2" fill={`url(#${brass})`} />
      <rect x="96" y="38" width="48" height="5" fill="#d8c29a" opacity="0.5" />
      <path d="M102 50h36M102 62h36M102 74h36" stroke="#3b2f21" strokeWidth="0.8" opacity="0.6" />
      <rect x="106" y="90" width="28" height="12" fill={`url(#${brass})`} opacity="0.85" />

      {/* body: a gothic arch flacon */}
      <path
        d="M58 292V170c0-44 27-68 62-68s62 24 62 68v122z"
        fill={`url(#${glass})`}
        stroke="#9a805d"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path d="M66 286V176c0-36 22-58 54-58s54 22 54 58v110z" fill={`url(#${liquid})`} opacity="0.8" />
      <path d="M66 176c0-36 22-58 54-58" fill="none" stroke="#f3e6cc" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M78 280V186" stroke="#f3e6cc" strokeOpacity="0.14" strokeWidth="5" strokeLinecap="round" />

      {/* label */}
      <rect x="88" y="206" width="64" height="58" fill="#0b090d" fillOpacity="0.72" stroke="#9a805d" strokeOpacity="0.7" strokeWidth="0.8" />
      <text
        x="120"
        y="236"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="22"
        fill="#d8d0c2"
      >
        {numeral}
      </text>
      <path d="M104 246h32" stroke="#9a805d" strokeWidth="0.7" />
      <text
        x="120"
        y="256"
        textAnchor="middle"
        fontFamily="DM Mono, monospace"
        fontSize="5.4"
        letterSpacing="1.6"
        fill="#938a80"
      >
        EREMOIR
      </text>
    </svg>
  )
}
