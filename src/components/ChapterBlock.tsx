import type { Story } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { useParallax } from '../lib/useParallax'
import { useReveal } from '../lib/useReveal'
import { Link } from '../lib/router'

export default function ChapterBlock({
  story,
  index,
  level = 3,
}: {
  story: Story
  index: number
  level?: 2 | 3
}) {
  const { t, tx } = useI18n()
  const mediaRef = useParallax<HTMLDivElement>(38)
  const bodyRef = useReveal<HTMLDivElement>()
  const Heading = level === 2 ? 'h2' : 'h3'

  return (
    <article className={`chapter ${index % 2 === 1 ? 'chapter--flip' : ''}`}>
      <Link to={`/archive/${story.slug}`} className="chapter__figure" aria-label={`${tx(story.title)} — ${t('readChapter')}`}>
        <div className="chapter__frame">
          <div className="chapter__media" ref={mediaRef}>
            <img
              src={story.image}
              alt={tx(story.alt)}
              width={880}
              height={1100}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: story.focal }}
            />
          </div>
          <span className="chapter__numeral" aria-hidden="true">
            {story.numeral}
          </span>
          <span className="chapter__status mono">{t('storyConcept')}</span>
          <span className="chapter__ticks" aria-hidden="true" />
        </div>
      </Link>

      <div className="chapter__body" ref={bodyRef} data-reveal="up">
        <p className="eyebrow chapter__theme">{tx(story.theme)}</p>
        <Heading className="chapter__title">
          <Link to={`/archive/${story.slug}`}>{tx(story.title)}</Link>
        </Heading>
        <p className="chapter__place">
          <span className="mono chapter__label">{t('placeLabel')}</span>
          <span>{tx(story.place)}</span>
        </p>
        <p className="chapter__excerpt">{tx(story.excerpt)}</p>
        <Link to={`/archive/${story.slug}`} className="link-arrow">
          <span>{t('readChapter')}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
