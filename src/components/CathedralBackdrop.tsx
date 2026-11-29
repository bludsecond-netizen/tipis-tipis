/**
 * A fixed architectural environment behind every page: receding nave arches,
 * ribbed vault lines, a stained-glass lancet and a rose-window glow. Drawn in
 * SVG so it stays sharp, weighs almost nothing and can be layered with fog,
 * light and photographic texture.
 */

const CX = 720
const BAYS = 7

type Bay = { k: number; path: string; left: number; right: number; springY: number }

const bays: Bay[] = Array.from({ length: BAYS }, (_, k) => {
  const s = Math.pow(0.82, k)
  const width = 620 * s
  const shaft = 200 * s
  const arch = width * 0.866
  const baseY = 820 - k * 26
  const springY = baseY - shaft
  const apexY = springY - arch
  const left = CX - width / 2
  const right = CX + width / 2
  const path = `M${left} ${baseY}V${springY}A${width} ${width} 0 0 1 ${CX} ${apexY}A${width} ${width} 0 0 1 ${right} ${springY}V${baseY}`
  return { k, path, left, right, springY }
})

const ribs = bays.slice(0, -1).map((bay, i) => {
  const next = bays[i + 1]
  return {
    k: bay.k,
    left: `M${bay.left} ${bay.springY}L${next.left} ${next.springY}`,
    right: `M${bay.right} ${bay.springY}L${next.right} ${next.springY}`,
  }
})

const floorLines = Array.from({ length: 7 }, (_, i) => {
  const y = 900 - i * i * 9
  return `M${120 + i * 18} ${y}H${1320 - i * 18}`
})

export default function CathedralBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__wash" />
      <svg
        className="backdrop__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="rose-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B49A72" stopOpacity=".30" />
            <stop offset="45%" stopColor="#542833" stopOpacity=".16" />
            <stop offset="100%" stopColor="#0B090D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B49A72" stopOpacity=".55" />
            <stop offset="45%" stopColor="#542833" stopOpacity=".5" />
            <stop offset="100%" stopColor="#241D24" stopOpacity=".2" />
          </linearGradient>
          <linearGradient id="pier" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0B090D" stopOpacity="0" />
            <stop offset="50%" stopColor="#D8D0C2" stopOpacity=".10" />
            <stop offset="100%" stopColor="#0B090D" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* distant rose-window light at the end of the nave */}
        <ellipse cx={CX} cy="392" rx="210" ry="230" fill="url(#rose-glow)" />

        {/* stained-glass lancets set into the left wall */}
        <g opacity=".5">
          <path
            d="M118 640V330a54 54 0 0 1 54-70 54 54 0 0 1 54 70v310Z"
            fill="url(#glass)"
            opacity=".45"
          />
          <path d="M118 640V330a54 54 0 0 1 54-70 54 54 0 0 1 54 70v310" stroke="#B49A72" strokeOpacity=".35" />
          <path d="M172 268v372M124 400h96M124 500h96M124 590h96" stroke="#0B090D" strokeOpacity=".55" strokeWidth="3" />
          <path
            d="M1210 660V360a48 48 0 0 1 48-62 48 48 0 0 1 48 62v300Z"
            fill="url(#glass)"
            opacity=".3"
          />
          <path d="M1210 660V360a48 48 0 0 1 48-62 48 48 0 0 1 48 62v300" stroke="#B49A72" strokeOpacity=".25" />
        </g>

        {/* receding bays */}
        {bays.map((bay) => (
          <path
            key={bay.k}
            d={bay.path}
            fill="none"
            stroke="#D8D0C2"
            strokeOpacity={0.14 - bay.k * 0.012}
            strokeWidth={1.4}
          />
        ))}
        {bays.map((bay) => (
          <path
            key={`inner-${bay.k}`}
            d={bay.path}
            fill="none"
            stroke="#0B090D"
            strokeOpacity=".5"
            strokeWidth={10 * Math.pow(0.82, bay.k)}
            transform="translate(0 4)"
            opacity=".6"
          />
        ))}

        {/* ribs converging on the vault */}
        {ribs.map((rib) => (
          <g key={`rib-${rib.k}`} stroke="#D8D0C2" strokeOpacity=".10" fill="none">
            <path d={rib.left} />
            <path d={rib.right} />
          </g>
        ))}

        {/* nearest piers */}
        <path d="M96 900V300h72v600Z" fill="url(#pier)" opacity=".5" />
        <path d="M1272 900V300h72v600Z" fill="url(#pier)" opacity=".4" />
        <path d="M96 900V300M168 900V300M1272 900V300M1344 900V300" stroke="#D8D0C2" strokeOpacity=".12" />

        {/* floor */}
        <g stroke="#D8D0C2" strokeOpacity=".035">
          {floorLines.map((d, i) => (
            <path key={i} d={d} />
          ))}
          <path d="M100 900L700 470M1340 900L740 470" />
        </g>
      </svg>

      <div className="backdrop__fog backdrop__fog--a" />
      <div className="backdrop__fog backdrop__fog--b" />
      <div className="rays" />
      <div className="rays rays--b" />
      <div className="backdrop__vignette" />
    </div>
  )
}
