import type { Localized } from '../lib/brand'
import { supportUi, type PolicySection } from '../lib/support'
import { useI18n } from '../lib/i18n'
import FactList from './FactList'
import HelpCta from './HelpCta'
import PageIntro from './PageIntro'
import Reveal from './Reveal'

/** Shared layout for long-form policy pages: sticky index + numbered sections. */
export default function PolicyPage({
  eyebrow,
  title,
  lead,
  sections,
  updated,
}: {
  eyebrow: Localized
  title: Localized
  lead: Localized
  sections: PolicySection[]
  updated?: Localized | null
}) {
  const { tx } = useI18n()
  const hasPending = sections.some((section) => section.facts?.some((fact) => !fact.value))

  return (
    <>
      <PageIntro
        eyebrow={tx(eyebrow)}
        title={tx(title)}
        lead={tx(lead)}
        note={
          <>
            {tx(supportUi.lastUpdated)}:{' '}
            {updated ? tx(updated) : <span className="pending">{tx(supportUi.pending)}</span>}
          </>
        }
      />

      <section className="section section--tight">
        <div className="shell policy">
          <nav className="policy__index" aria-label={tx(supportUi.onThisPage)}>
            <p className="eyebrow">{tx(supportUi.onThisPage)}</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                    {tx(section.title)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="policy__body">
            {hasPending ? <p className="policy__pendingNote">{tx(supportUi.pendingNote)}</p> : null}
            {sections.map((section, index) => (
              <Reveal key={section.id} as="section" className="policy__section">
                <h2 id={section.id} className="policy__title">
                  <span className="mono policy__no">{String(index + 1).padStart(2, '0')}</span>
                  {tx(section.title)}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.en} className="policy__text">
                    {tx(paragraph)}
                  </p>
                ))}
                {section.facts ? <FactList facts={section.facts} /> : null}
              </Reveal>
            ))}
            <HelpCta />
          </div>
        </div>
      </section>
    </>
  )
}
