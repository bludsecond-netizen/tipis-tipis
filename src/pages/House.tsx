import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { brand, principles, stageFacts } from '../lib/brand'
import { useI18n } from '../lib/i18n'

export default function House() {
  const { t, tx } = useI18n()

  return (
    <>
      <PageIntro
        eyebrow={t('houseEyebrow')}
        title={brand.name}
        lead={t('houseLead')}
        note={`${brand.location} · ${brand.year} · ${t('prelaunch')}`}
      />

      <section className="section">
        <div className="shell house__grid">
          <div className="house__prose">
            <Reveal>
              <p className="lede">{t('houseBody')}</p>
            </Reveal>
            <Reveal delay={110}>
              <p>{t('houseBody2')}</p>
            </Reveal>
          </div>

          <Reveal delay={120} className="statuscard">
            <p className="eyebrow">{t('stageTitle')}</p>
            <dl className="statuscard__list">
              {stageFacts.map((fact) => (
                <div key={fact.label.en} className="statuscard__row">
                  <dt>{tx(fact.label)}</dt>
                  <dd className="mono">{tx(fact.value)}</dd>
                </div>
              ))}
            </dl>
            <p className="mono statuscard__foot">{t('prelaunch')}</p>
          </Reveal>
        </div>

        <div className="shell principles">
          <Reveal>
            <p className="eyebrow">
              <span className="index-no">·</span> {t('threeRules')}
            </p>
          </Reveal>
          <div className="principles__grid">
            {principles.map((principle, index) => (
              <Reveal key={principle.title.en} delay={index * 90} className="principle">
                <p className="mono principle__no">{String(index + 1).padStart(2, '0')}</p>
                <h2 className="principle__title">{tx(principle.title)}</h2>
                <p className="principle__body">{tx(principle.body)}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="shell house__closing">
          <Reveal>
            <p className="eyebrow">{t('stageTitle')}</p>
            <p className="house__closingText">{t('houseClosing')}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
