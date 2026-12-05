import { catalogMeta, catalogUi, concentrations, families, formatIdr, lowestPrice, type Product } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import Vessel from './Vessel'

export default function ProductCard({ product, level = 2 }: { product: Product; level?: 2 | 3 }) {
  const { tx } = useI18n()
  const Heading = level === 2 ? 'h2' : 'h3'
  const href = `/fragrances/${product.slug}`
  const sizes = product.sizes.map((size) => `${size.ml} ml`).join(' · ')

  return (
    <article className="pcard">
      <Link to={href} className="pcard__figure" tabIndex={-1} aria-hidden="true">
        <span className="pcard__numeral">{product.numeral}</span>
        {catalogMeta.sample ? <span className="mono pcard__badge">{tx(catalogUi.sampleBadge)}</span> : null}
        <Vessel tint={product.tint} numeral={product.numeral} className="pcard__vessel" />
        <img
          className="pcard__mood"
          src={product.gallery[product.gallery.length - 1].src}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: product.gallery[product.gallery.length - 1].focal }}
        />
      </Link>

      <div className="pcard__body">
        <p className="mono pcard__meta">
          {tx(families[product.family])} · {tx(concentrations[product.concentration].name)}
        </p>
        <Heading className="pcard__title">
          <Link to={href}>{tx(product.name)}</Link>
        </Heading>
        <p className="pcard__tagline">{tx(product.tagline)}</p>
        <div className="pcard__foot">
          <p className="pcard__price">
            <span className="mono">{tx(catalogUi.from)}</span> {formatIdr(lowestPrice(product))}
          </p>
          <p className="mono pcard__sizes">{sizes}</p>
        </div>
      </div>
    </article>
  )
}
