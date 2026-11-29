import Bottle3D from '../components/Bottle3D'
import ChapterBlock from '../components/ChapterBlock'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import { brand, stageFacts, stories, thesisLines } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function Home() {
  const { t, tx } = useI18n()

  return (
    <>
      <Hero />

      <section className="thesis">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">
              <span className="index-no">03</span> {t('thesisEyebrow')}
            </p>
          </Reveal>
          <h2 className="thesis__statement">
            {thesisLines.map((line, index) => (
              <Reveal
                key={line.en}
                variant="mask"
                delay={index * 140}
                className={`thesis__line ${index === 1 ? 'thesis__line--em' : ''}`}
              >
                {index === 1 ? <em>{tx(line)}</em> : <span>{tx(line)}</span>}
              </Reveal>
            ))}
          </h2>

          <div className="thesis__notes">
            <Reveal delay={100} className="thesis__note">
              <p className="eyebrow">{t('premiseLabel')}</p>
              <p>{t('premise')}</p>
            </Reveal>
            <Reveal delay={220} className="thesis__note">
              <p className="eyebrow">{t('methodLabel')}</p>
              <p>{t('method')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="shell">
          <header className="section-head">
            <Reveal>
              <p className="eyebrow">
                <span className="index-no">04</span> {t('collectionEyebrow')}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="section-head__title">{tx(brand.collection)}</h2>
            </Reveal>
            <Reveal delay={160} className="section-head__aside">
              <Link to="/collection" className="link-arrow">
                <span>{t('viewCollection')}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </header>

          <div className="chapters">
            {stories.map((story, index) => (
              <ChapterBlock key={story.slug} story={story} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="vessel">
        <div className="shell vessel__grid">
          <div className="vessel__copy">
            <Reveal>
              <p className="eyebrow">
                <span className="index-no">05</span> {t('vesselEyebrow')}
              </p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="vessel__title">{t('vesselTitle')}</h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="lede">{t('vesselBody')}</p>
            </Reveal>
            <Reveal delay={220}>
              <dl className="spec">
                <div>
                  <dt className="mono">{t('specMaterial')}</dt>
                  <dd>{t('specMaterialValue')}</dd>
                </div>
                <div>
                  <dt className="mono">{t('specStatus')}</dt>
                  <dd>{t('specStatusValue')}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <Bottle3D />
        </div>
      </section>

      <section className="housenote">
        <div className="shell housenote__grid">
          <div className="housenote__copy">
            <Reveal>
              <p className="eyebrow">
                <span className="index-no">06</span> {t('houseEyebrow')}
              </p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="housenote__title">{t('houseTitle')}</h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="lede">{t('houseLead')}</p>
            </Reveal>
            <Reveal delay={210}>
              <Link to="/house" className="link-arrow">
                <span>{t('houseCta')}</span>
                <span aria-hidden="true">→</span>
              </Link>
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
      </section>
    </>
  )
}
