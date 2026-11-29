import type { CSSProperties } from 'react'
import { brand } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { useParallax } from '../lib/useParallax'
import { Link } from '../lib/router'
import Emblem from './Emblem'

export default function Hero() {
  const { t, tx } = useI18n()
  const photoRef = useParallax<HTMLDivElement>(72)

  return (
    <section className="hero">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__photo" ref={photoRef}>
          <img
            src="/img/cathedral.jpg"
            alt=""
            width={1392}
            height={752}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero__shade" />
        <div className="hero__window" />
      </div>

      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            {t('heroEyebrow')}
          </p>

          <h1 className="hero__name" aria-label={brand.name}>
            {brand.name.split('').map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="hero__letter"
                style={{ '--i': index } as CSSProperties}
                aria-hidden="true"
              >
                {letter}
              </span>
            ))}
          </h1>

          <div className="hero__rule" aria-hidden="true">
            <span />
          </div>

          <p className="hero__tagline">{tx(brand.tagline)}</p>
          <p className="hero__line">{tx(brand.heroLine)}</p>

          <div className="hero__actions">
            <Link className="btn" to="/archive">
              <span>{t('enterArchive')}</span>
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="hero__mark">
          <div className="hero__markGlow" aria-hidden="true" />
          <Emblem title="EREMOIR house mark" />
          <p className="mono hero__caption">FIG. I — THE HOUSE MARK</p>
        </div>

        <p className="mono hero__vertical" aria-hidden="true">
          ARCHIVE № 001 · {brand.location} · {brand.year}
        </p>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="mono">{t('scroll')}</span>
        <span className="hero__scrollLine" />
      </div>
    </section>
  )
}
