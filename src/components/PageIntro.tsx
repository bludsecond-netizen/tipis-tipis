import type { ReactNode } from 'react'

export default function PageIntro({
  eyebrow,
  title,
  lead,
  note,
}: {
  eyebrow: string
  title: string
  lead?: string
  note?: ReactNode
}) {
  return (
    <header className="intro">
      <div className="shell">
        <p className="eyebrow intro__eyebrow">
          <span className="intro__tick" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="intro__title">{title}</h1>
        <div className="intro__foot">
          {lead ? <p className="intro__lead">{lead}</p> : null}
          {note ? <p className="mono intro__note">{note}</p> : null}
        </div>
      </div>
    </header>
  )
}
