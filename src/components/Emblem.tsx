/**
 * The house mark, drawn as a cathedral facade seen flat: moulded lancet, a
 * twelve-light rose window, a string course, and an E set into the portal as
 * though carved on the tympanum. Pure vector linework, so it holds up as an
 * engraving and reduces to a clear silhouette at favicon size.
 */

const ROSE = { cx: 100, cy: 96, outer: 38, inner: 30, hub: 9 }

const polar = (angle: number, radius: number): [number, number] => [
  ROSE.cx + Math.cos(angle) * radius,
  ROSE.cy + Math.sin(angle) * radius,
]

const spokes = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2
  const [x1, y1] = polar(angle, ROSE.hub + 1)
  const [x2, y2] = polar(angle, ROSE.inner - 1)
  return { key: i, x1, y1, x2, y2 }
})

/** eight pointed openings between the two rings, drawn as lancet heads */
const petals = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2
  const spread = 0.3
  const [ax, ay] = polar(angle - spread, ROSE.inner)
  const [bx, by] = polar(angle + spread, ROSE.inner)
  const [cx, cy] = polar(angle, ROSE.outer)
  const [c1x, c1y] = polar(angle - 0.12, ROSE.outer - 1.5)
  const [c2x, c2y] = polar(angle + 0.12, ROSE.outer - 1.5)
  return {
    key: i,
    d: `M${ax.toFixed(2)} ${ay.toFixed(2)}Q${c1x.toFixed(2)} ${c1y.toFixed(2)} ${cx.toFixed(2)} ${cy.toFixed(
      2,
    )}Q${c2x.toFixed(2)} ${c2y.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`,
  }
})

export default function Emblem({
  className,
  title,
}: {
  className?: string
  title?: string
}) {
  return (
    <svg
      className={className ? `emblem ${className}` : 'emblem'}
      viewBox="0 0 200 320"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}

      {/* stone wash inside the portal */}
      <path
        d="M36 298V136A132 132 0 0 1 100 24A132 132 0 0 1 164 136V298Z"
        fill="currentColor"
        fillOpacity=".05"
        stroke="none"
      />

      {/* portal mouldings */}
      <path
        className="emblem__frame"
        pathLength={1}
        d="M32 298V136A136 136 0 0 1 100 20A136 136 0 0 1 168 136V298"
      />
      <path
        className="emblem__frame"
        pathLength={1}
        d="M42 298V136A126 126 0 0 1 100 30A126 126 0 0 1 158 136V298"
        opacity=".5"
      />

      {/* jambs, capitals, plinth */}
      <path d="M23 298V160M177 298V160" opacity=".55" />
      <path d="M17 160h12M171 160h12M17 154h12M171 154h12" opacity=".6" />
      <path d="M24 298h152M32 305h136" opacity=".75" />

      {/* rose window */}
      <g className="emblem__tracery">
        <circle
          className="emblem__rose"
          pathLength={1}
          cx={ROSE.cx}
          cy={ROSE.cy}
          r={ROSE.outer}
        />
        <circle cx={ROSE.cx} cy={ROSE.cy} r={ROSE.inner} opacity=".8" />
        {spokes.map((spoke) => (
          <path
            key={spoke.key}
            d={`M${spoke.x1} ${spoke.y1}L${spoke.x2} ${spoke.y2}`}
            opacity=".75"
          />
        ))}
        {petals.map((petal) => (
          <path key={petal.key} d={petal.d} opacity=".55" />
        ))}
      </g>

      {/* carved finial between rose and apex */}
      <path d="M100 58v-9" opacity=".7" />
      <circle cx="100" cy="45" r="4" opacity=".7" />

      {/* string course between window and portal */}
      <path d="M50 146h100" opacity=".5" />
      <path d="M50 140v11M150 140v11" opacity=".5" />

      {/* portal below: the monogram is carved into it */}
      <path d="M54 298V226A48 48 0 0 1 100 178A48 48 0 0 1 146 226V298" />
      <path
        d="M61 298V230A41 41 0 0 1 100 189A41 41 0 0 1 139 230V298"
        opacity=".42"
      />

      {/* the E */}
      <g className="emblem__e" strokeWidth={5.8} strokeLinecap="butt">
        <path pathLength={1} d="M78 200V280" />
        <path pathLength={1} d="M78 202h46" />
        <path pathLength={1} d="M78 240h38" />
        <path pathLength={1} d="M78 278h50" />
        <path pathLength={1} d="M124 202v10" />
        <path pathLength={1} d="M116 233v14" />
        <path pathLength={1} d="M128 278v-10" />
      </g>
    </svg>
  )
}
