import FactList from '../components/FactList'
import HelpCta from '../components/HelpCta'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { faqGroups, supportUi } from '../lib/support'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function Faq() {
  const { tx } = useI18n()

  return (
    <>
      <PageIntro eyebrow={tx(supportUi.faqEyebrow)} title={tx(supportUi.faqTitle)} lead={tx(supportUi.faqLead)} />

      <section className="section section--tight">
        <div className="shell faq">
          {faqGroups.map((group, groupIndex) => (
            <Reveal key={group.id} as="section" className="faq__group">
              <h2 className="faq__groupTitle" id={group.id}>
                <span className="mono policy__no">{String(groupIndex + 1).padStart(2, '0')}</span>
                {tx(group.title)}
              </h2>
              <div className="faq__list">
                {group.items.map((item) => (
                  <details key={item.id} className="faq__item" id={item.id}>
                    <summary className="faq__q">
                      <span>{tx(item.q)}</span>
                      <span className="faq__sign" aria-hidden="true" />
                    </summary>
                    <div className="faq__a">
                      <p>{tx(item.a)}</p>
                      {item.facts ? <FactList facts={item.facts} /> : null}
                      {item.link ? (
                        <Link to={item.link.to} className="link-arrow">
                          <span>{tx(item.link.label)}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      ) : null}
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          ))}
          <HelpCta />
        </div>
      </section>
    </>
  )
}
