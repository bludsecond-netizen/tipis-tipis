import { useParallax } from '../lib/useParallax'
import Reveal from '../components/Reveal'
import { stories } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import NotFound from './NotFound'

export default function Story({ slug }: { slug: string }) {
  const { t, tx } = useI18n()
  const mediaRef = useParallax<HTMLDivElement>(46)
  const index = stories.findIndex((item) => item.slug === slug)

  if (index === -1) return <NotFound />

  const story = stories[index]
  const prev = stories[(index - 1 + stories.length) % stories.length]
  const next = stories[(index + 1) % stories.length]

  return (
    <article className="story">
      <header className="story__head">
        <div className="shell">
          <p className="eyebrow story__crumb">
            <Link to="/archive">{t('navArchive')}</Link>
            <span aria-hidden="true">/</span>
            <span>{story.numeral}</span>
          </p>
          <h1 className="story__title">{tx(story.title)}</h1>
          <p className="story__theme">{tx(story.theme)}</p>
        </div>
      </header>

      <figure className="story__figure">
        <div className="story__media">
          <div className="story__parallax" ref={mediaRef}>
            <img
              src={story.image}
              alt={tx(story.alt)}
              width={880}
              height={1184}
              fetchPriority="high"
              decoding="async"
              style={{ objectPosition: story.focal }}
            />
          </div>
        </div>
        <figcaption className="shell mono story__caption">
          <span>{t('storyConcept')}</span>
          <span>
            FIG. {story.numeral} — {tx(story.place)}
          </span>
        </figcaption>
      </figure>

      <div className="shell story__body">
        <Reveal className="layer">
          <div className="layer__head">
            <p className="mono layer__no">01</p>
            <h2 className="layer__title">{t('placeLabel')}</h2>
          </div>
          <p className="layer__text layer__text--lead">{tx(story.place)}</p>
        </Reveal>

        <Reveal className="layer">
          <div className="layer__head">
            <p className="mono layer__no">02</p>
            <h2 className="layer__title">{t('memoryLabel')}</h2>
          </div>
          <div className="layer__prose">
            {tx(story.memory)
              .split('\n\n')
              .map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
          </div>
        </Reveal>

        <Reveal className="layer layer--scent">
          <div className="layer__head">
            <p className="mono layer__no">03</p>
            <h2 className="layer__title">{t('scentLabel')}</h2>
          </div>
          <p className="layer__empty">
            <em>{t('scentEmpty')}</em>
          </p>
          <p className="layer__note">{t('scentNote')}</p>
        </Reveal>
      </div>

      <nav className="story__nav" aria-label={t('navArchive')}>
        <div className="shell story__navGrid">
          <Link to={`/archive/${prev.slug}`} className="story__navItem">
            <span className="mono">← {t('prevChapter')}</span>
            <span className="story__navTitle">{tx(prev.title)}</span>
          </Link>
          <Link to={`/archive/${next.slug}`} className="story__navItem story__navItem--end">
            <span className="mono">{t('nextChapter')} →</span>
            <span className="story__navTitle">{tx(next.title)}</span>
          </Link>
        </div>
      </nav>

      <p className="shell story__back">
        <Link to="/archive" className="link-arrow">
          <span aria-hidden="true">←</span>
          <span>{t('backArchive')}</span>
        </Link>
      </p>
    </article>
  )
}
