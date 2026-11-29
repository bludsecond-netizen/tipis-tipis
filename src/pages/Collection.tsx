import ChapterBlock from '../components/ChapterBlock'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { brand, stories } from '../lib/brand'
import { useI18n } from '../lib/i18n'

export default function Collection() {
  const { t, tx } = useI18n()

  return (
    <>
      <PageIntro
        eyebrow={t('collectionEyebrow')}
        title={tx(brand.collection)}
        lead={t('collectionLead')}
        note={t('storyConcept')}
      />

      <section className="section">
        <div className="shell">
          <div className="chapters chapters--collection">
            {stories.map((story, index) => (
              <ChapterBlock key={story.slug} story={story} index={index} level={2} />
            ))}
          </div>

          <Reveal className="notice">
            <p className="eyebrow">{t('stageTitle')}</p>
            <p className="notice__body">{t('collectionNote')}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
