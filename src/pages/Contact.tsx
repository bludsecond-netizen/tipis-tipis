import { useId, useMemo, useState } from 'react'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { brand } from '../lib/brand'
import {
  contact,
  contactEmail,
  formatWhatsapp,
  mailtoLink,
  whatsappLink,
  whatsappNumber,
} from '../lib/contact'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import { contactSubjects, supportUi } from '../lib/support'

export default function Contact() {
  const { tx } = useI18n()
  const formId = useId()
  const [subjectId, setSubjectId] = useState(contactSubjects[0].id)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const number = whatsappNumber()
  const email = contactEmail()
  const subject = contactSubjects.find((item) => item.id === subjectId) ?? contactSubjects[0]

  const { waHref, mailHref } = useMemo(() => {
    const trimmedName = name.trim().slice(0, 80)
    const trimmedMessage = message.trim().slice(0, 1200)
    const lines = [
      tx(supportUi.greeting),
      trimmedName ? `${tx(supportUi.nameIntro)} ${trimmedName}.` : '',
      `${tx(supportUi.subjectPrefix)}: ${tx(subject.label)}`,
      trimmedMessage ? `\n${trimmedMessage}` : '',
    ].filter(Boolean)
    const body = lines.join('\n')
    return {
      waHref: whatsappLink(body),
      mailHref: mailtoLink(`${brand.name} — ${tx(subject.label)}`, body),
    }
  }, [name, message, subject, tx])

  return (
    <>
      <PageIntro
        eyebrow={tx(supportUi.contactEyebrow)}
        title={tx(supportUi.contactTitle)}
        lead={tx(supportUi.contactLead)}
        note={`${brand.location} · ${brand.year}`}
      />

      <section className="section section--tight">
        <div className="shell contact">
          <Reveal className="contact__compose">
            <form className="compose" onSubmit={(event) => event.preventDefault()} aria-describedby={`${formId}-privacy`}>
              <fieldset className="compose__subjects">
                <legend className="eyebrow">{tx(supportUi.subjectLegend)}</legend>
                <div className="chips">
                  {contactSubjects.map((item) => (
                    <label key={item.id} className="chip">
                      <input
                        type="radio"
                        name={`${formId}-subject`}
                        value={item.id}
                        checked={item.id === subjectId}
                        onChange={() => setSubjectId(item.id)}
                      />
                      <span>{tx(item.label)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="field">
                <span className="eyebrow">{tx(supportUi.nameLabel)}</span>
                <input
                  type="text"
                  value={name}
                  maxLength={80}
                  autoComplete="name"
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <label className="field">
                <span className="eyebrow">{tx(supportUi.messageLabel)}</span>
                <textarea
                  rows={5}
                  value={message}
                  maxLength={1200}
                  placeholder={tx(supportUi.messagePlaceholder)}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>

              <p className="compose__privacy" id={`${formId}-privacy`}>
                {tx(supportUi.privacyNote)}
              </p>
            </form>
          </Reveal>

          <div className="contact__channels">
            <Reveal delay={80} className={`channel ${waHref ? '' : 'is-off'}`}>
              <p className="eyebrow">
                <span className="index-no">01</span> {tx(supportUi.whatsappTitle)}
              </p>
              <p className="channel__value">
                {number ? formatWhatsapp(number) : <span className="pending mono">{tx(supportUi.channelOff)}</span>}
              </p>
              <p className="channel__body">{waHref ? tx(supportUi.whatsappBody) : tx(supportUi.channelOffBody)}</p>
              {waHref ? (
                <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">
                  <span>{tx(supportUi.whatsappCta)}</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </a>
              ) : (
                <button className="btn" type="button" disabled>
                  <span>{tx(supportUi.whatsappCta)}</span>
                </button>
              )}
            </Reveal>

            <Reveal delay={160} className={`channel ${mailHref ? '' : 'is-off'}`}>
              <p className="eyebrow">
                <span className="index-no">02</span> {tx(supportUi.emailTitle)}
              </p>
              <p className="channel__value">
                {email ? email : <span className="pending mono">{tx(supportUi.channelOff)}</span>}
              </p>
              <p className="channel__body">{mailHref ? tx(supportUi.emailBody) : tx(supportUi.channelOffBody)}</p>
              {mailHref ? (
                <a className="btn" href={mailHref}>
                  <span>{tx(supportUi.emailCta)}</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </a>
              ) : (
                <button className="btn" type="button" disabled>
                  <span>{tx(supportUi.emailCta)}</span>
                </button>
              )}
            </Reveal>

            <Reveal delay={220} className="channel channel--meta">
              <dl className="facts">
                <div className={`facts__row ${contact.hours ? '' : 'is-pending'}`}>
                  <dt>{tx(supportUi.hoursLabel)}</dt>
                  <dd>
                    {contact.hours ? (
                      tx(contact.hours)
                    ) : (
                      <>
                        <span className="pending mono">{tx(supportUi.pending)}</span>
                        <span className="facts__hint">{tx(supportUi.hoursHint)}</span>
                      </>
                    )}
                  </dd>
                </div>
              </dl>
              <ul className="channel__links">
                <li><Link to="/faq">{tx(supportUi.navFaq)}</Link></li>
                <li><Link to="/shipping">{tx(supportUi.navShipping)}</Link></li>
                <li><Link to="/terms">{tx(supportUi.navTerms)}</Link></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
