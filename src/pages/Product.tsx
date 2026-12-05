import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import ProductCard from '../components/ProductCard'
import PurchasePanel from '../components/PurchasePanel'
import Reveal from '../components/Reveal'
import SampleNotice from '../components/SampleNotice'
import Vessel from '../components/Vessel'
import { stories } from '../lib/brand'
import {
  catalogMeta,
  catalogUi,
  concentrations,
  families,
  findProduct,
  formatIdr,
  products,
  type Product as ProductType,
} from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import NotFound from './NotFound'

export default function Product({ slug }: { slug: string }) {
  const product = findProduct(slug)
  if (!product) return <NotFound />
  return <ProductView key={product.slug} product={product} />
}

function ProductView({ product }: { product: ProductType }) {
  const { tx } = useI18n()
  const [sizeId, setSizeId] = useState(product.sizes[product.sizes.length > 1 ? 1 : 0].id)
  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0]
  const concentration = concentrations[product.concentration]
  const story = product.storySlug ? stories.find((s) => s.slug === product.storySlug) : undefined
  const index = products.findIndex((p) => p.slug === product.slug)
  const related = [1, 2, 3].map((step) => products[(index + step) % products.length]).filter((p) => p !== product)

  return (
    <article className="product">
      <div className="shell">
        <p className="eyebrow product__crumb">
          <Link to="/fragrances">{tx(catalogUi.title)}</Link>
          <span aria-hidden="true">/</span>
          <span>{product.numeral}</span>
        </p>

        <div className="product__top">
          <Gallery product={product} />

          <div className="product__info">
            <p className="mono product__meta">
              {catalogMeta.sample ? <span className="product__badge">{tx(catalogUi.sampleBadge)}</span> : null}
              {tx(families[product.family])}
            </p>
            <h1 className="product__title">{tx(product.name)}</h1>
            <p className="product__tagline">{tx(product.tagline)}</p>
            <p className="product__concentration mono">
              {tx(concentration.name)} · {concentration.range[0]}–{concentration.range[1]}%
            </p>
            <p className="product__desc">{tx(product.description)}</p>

            <fieldset className="sizes">
              <legend className="mono sizes__legend">{tx(catalogUi.size)}</legend>
              <div className="sizes__options">
                {product.sizes.map((option) => (
                  <label key={option.id} className="size">
                    <input
                      type="radio"
                      name={`size-${product.slug}`}
                      value={option.id}
                      checked={option.id === size.id}
                      onChange={() => setSizeId(option.id)}
                    />
                    <span className="size__ml">{option.ml} ml</span>
                    <span className="mono size__price">{formatIdr(option.priceIdr)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="product__price">
              <p className="mono">{tx(catalogUi.price)}</p>
              <p className="product__amount" aria-live="polite">
                {formatIdr(size.priceIdr)}
              </p>
              <p className="mono product__perml">
                {formatIdr(Math.round(size.priceIdr / size.ml))} {tx(catalogUi.perMl)} ·{' '}
                {catalogMeta.sample ? tx(catalogUi.priceNote) : null}
              </p>
            </div>

            <PurchasePanel product={product} size={size} />
          </div>
        </div>

        <SampleNotice compact />

        <Reveal className="layer product__section">
          <div className="layer__head">
            <p className="mono layer__no">01</p>
            <h2 className="layer__title">{tx(catalogUi.notesTitle)}</h2>
          </div>
          <div>
            <p className="product__sublead">{tx(catalogUi.notesLead)}</p>
            <Pyramid product={product} />
          </div>
        </Reveal>

        <Reveal className="layer product__section">
          <div className="layer__head">
            <p className="mono layer__no">02</p>
            <h2 className="layer__title">{tx(catalogUi.concentrationTitle)}</h2>
          </div>
          <div className="conc">
            <p className="conc__name">{tx(concentration.name)}</p>
            <p className="product__sublead">{tx(concentration.body)}</p>
            <ConcentrationScale active={product.concentration} />
            <p className="mono conc__note">{tx(catalogUi.concentrationNote)}</p>
          </div>
        </Reveal>

        <Reveal className="layer product__section">
          <div className="layer__head">
            <p className="mono layer__no">03</p>
            <h2 className="layer__title">{tx(catalogUi.storyTitle)}</h2>
          </div>
          {story ? (
            <div className="product__story">
              <p className="product__storyline">{tx(story.excerpt)}</p>
              <Link to={`/archive/${story.slug}`} className="link-arrow">
                <span>
                  {tx(catalogUi.storyLink)} · {tx(story.title)}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <p className="product__sublead">{tx(catalogUi.noStory)}</p>
          )}
        </Reveal>
      </div>

      <section className="section product__related" aria-labelledby="related-title">
        <div className="shell">
          <div className="product__relatedhead">
            <h2 id="related-title" className="product__relatedtitle">
              {tx(catalogUi.related)}
            </h2>
            <Link to="/fragrances" className="link-arrow">
              <span>{tx(catalogUi.back)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="catalog catalog--related">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} level={3} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}

function Gallery({ product }: { product: ProductType }) {
  const { tx } = useI18n()
  const frames = product.gallery.length + 1 // frame 0 is the drawn vessel
  const [active, setActive] = useState(0)

  const go = (step: number) => setActive((value) => (value + step + frames) % frames)
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  const label = (i: number) => (i === 0 ? tx(catalogUi.galleryVessel) : tx(product.gallery[i - 1].alt))

  return (
    <section className="gallery" aria-roledescription="carousel" aria-label={tx(catalogUi.gallery)} onKeyDown={onKey}>
      <div className="gallery__stage" aria-live="polite">
        {Array.from({ length: frames }, (_, i) => (
          <div key={i} className={`gallery__frame ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
            {i === 0 ? (
              <div className="gallery__vessel">
                <Vessel tint={product.tint} numeral={product.numeral} title={label(0)} className="gallery__svg" />
              </div>
            ) : (
              <img
                src={product.gallery[i - 1].src}
                alt={label(i)}
                width={880}
                height={1100}
                decoding="async"
                loading={i === 1 ? 'eager' : 'lazy'}
                style={{ objectPosition: product.gallery[i - 1].focal }}
              />
            )}
          </div>
        ))}
        <span className="gallery__ticks" aria-hidden="true" />
        <div className="gallery__nav">
          <button type="button" className="gallery__arrow" onClick={() => go(-1)} aria-label={tx(catalogUi.prevImage)}>
            ←
          </button>
          <span className="mono gallery__count">
            {String(active + 1).padStart(2, '0')} / {String(frames).padStart(2, '0')}
          </span>
          <button type="button" className="gallery__arrow" onClick={() => go(1)} aria-label={tx(catalogUi.nextImage)}>
            →
          </button>
        </div>
      </div>

      <div className="gallery__thumbs">
        {Array.from({ length: frames }, (_, i) => (
          <button
            key={i}
            type="button"
            className="gallery__thumb"
            aria-pressed={i === active}
            aria-label={`${tx(catalogUi.showImage)} ${i + 1}: ${label(i)}`}
            onClick={() => setActive(i)}
          >
            {i === 0 ? (
              <Vessel tint={product.tint} numeral={product.numeral} />
            ) : (
              <img
                src={product.gallery[i - 1].src}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: product.gallery[i - 1].focal }}
              />
            )}
          </button>
        ))}
      </div>
      <p className="mono gallery__note">{tx(catalogUi.galleryNote)}</p>
    </section>
  )
}

function Pyramid({ product }: { product: ProductType }) {
  const { tx } = useI18n()
  const tiers = [
    { key: 'top', label: catalogUi.top, hint: catalogUi.topHint, notes: product.notes.top },
    { key: 'heart', label: catalogUi.heart, hint: catalogUi.heartHint, notes: product.notes.heart },
    { key: 'base', label: catalogUi.base, hint: catalogUi.baseHint, notes: product.notes.base },
  ] as const

  return (
    <ol className="pyramid">
      {tiers.map((tier, i) => (
        <li key={tier.key} className={`pyramid__tier pyramid__tier--${tier.key}`} style={{ '--i': i } as CSSProperties}>
          <div className="pyramid__label">
            <span className="mono pyramid__no">{String(i + 1).padStart(2, '0')}</span>
            <span className="pyramid__name">{tx(tier.label)}</span>
            <span className="mono pyramid__hint">{tx(tier.hint)}</span>
          </div>
          <ul className="pyramid__notes">
            {tier.notes.map((note) => (
              <li key={note.en} className="pyramid__note">
                {tx(note)}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

function ConcentrationScale({ active }: { active: keyof typeof concentrations }) {
  const { tx } = useI18n()
  const max = 30
  return (
    <div className="scale">
      <p className="mono scale__label">{tx(catalogUi.concentrationScale)}</p>
      <div className="scale__track">
        {Object.values(concentrations).map((c) => (
          <span
            key={c.id}
            className={`scale__band ${c.id === active ? 'is-active' : ''}`}
            title={`${tx(c.name)} · ${c.range[0]}–${c.range[1]}%`}
            style={{ left: `${(c.range[0] / max) * 100}%`, width: `${((c.range[1] - c.range[0]) / max) * 100}%` }}
          >
            <span className="mono scale__bandlabel">{tx(c.name)}</span>
          </span>
        ))}
      </div>
      <div className="scale__ticks mono" aria-hidden="true">
        {[0, 10, 20, 30].map((v) => (
          <span key={v} style={{ left: `${(v / max) * 100}%` }}>
            {v}%
          </span>
        ))}
      </div>
    </div>
  )
}
