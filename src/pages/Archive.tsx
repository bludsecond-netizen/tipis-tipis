import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { stories } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function Archive() {
  const { t, tx } = useI18n()

  return (
    <>
      <PageIntro
        eyebrow={t('archiveEyebrow')}
        title={t('navArchive')}
        lead={t('archiveLead')}
        note={`${stories.length} ${t('colChapter').toLowerCase()} · ${t('prelaunch')}`}
      />

      <section className="section section--tight">
        <div className="shell">
          <div className="index">
            <div className="index__head" aria-hidden="true">
              <span className="mono">{t('colNo')}</span>
              <span className="mono">{t('colChapter')}</span>
              <span className="mono">{t('colPlace')}</span>
              <span className="mono">{t('colTheme')}</span>
              <span className="mono index__status">{t('colStatus')}</span>
            </div>

            {stories.map((story, index) => (
              <Reveal key={story.slug} delay={index * 70} className="index__item" as="div">
                <Link to={`/archive/${story.slug}`} className="index__row">
                  <span className="mono index__no">{story.numeral}</span>
                  <span className="index__title">{tx(story.title)}</span>
                  <span className="index__place">{tx(story.place)}</span>
                  <span className="index__theme">{tx(story.theme)}</span>
                  <span className="index__status mono">{t('storyConcept')}</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="index__foot mono">{t('scentNote')}</p>
        </div>
      </section>
    </>
  )
}
