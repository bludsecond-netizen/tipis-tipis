import { useMemo, useState } from 'react'
import PageIntro from '../components/PageIntro'
import ProductCard from '../components/ProductCard'
import SampleNotice from '../components/SampleNotice'
import {
  catalogUi,
  concentrations,
  families,
  lowestPrice,
  products,
  type ConcentrationId,
  type Family,
} from '../lib/catalog'
import { useI18n } from '../lib/i18n'

type Sort = 'featured' | 'price-asc' | 'price-desc'

const familyIds = [...new Set(products.map((p) => p.family))] as Family[]
const concentrationIds = [...new Set(products.map((p) => p.concentration))] as ConcentrationId[]

export default function Fragrances() {
  const { tx } = useI18n()
  const [family, setFamily] = useState<Family | 'all'>('all')
  const [concentration, setConcentration] = useState<ConcentrationId | 'all'>('all')
  const [sort, setSort] = useState<Sort>('featured')

  const visible = useMemo(() => {
    const list = products.filter(
      (p) => (family === 'all' || p.family === family) && (concentration === 'all' || p.concentration === concentration),
    )
    if (sort === 'price-asc') return [...list].sort((a, b) => lowestPrice(a) - lowestPrice(b))
    if (sort === 'price-desc') return [...list].sort((a, b) => lowestPrice(b) - lowestPrice(a))
    return list
  }, [family, concentration, sort])

  const filtered = family !== 'all' || concentration !== 'all'

  return (
    <>
      <PageIntro
        eyebrow={tx(catalogUi.eyebrow)}
        title={tx(catalogUi.title)}
        lead={tx(catalogUi.lead)}
        note={tx(catalogUi.sampleTitle)}
      />

      <section className="section section--tight">
        <div className="shell">
          <SampleNotice />

          <div className="filters" role="group" aria-label={tx(catalogUi.filterFamily)}>
            <fieldset className="filters__group">
              <legend className="mono filters__legend">{tx(catalogUi.filterFamily)}</legend>
              <div className="chips">
                <button type="button" className="chip" aria-pressed={family === 'all'} onClick={() => setFamily('all')}>
                  {tx(catalogUi.all)}
                </button>
                {familyIds.map((id) => (
                  <button key={id} type="button" className="chip" aria-pressed={family === id} onClick={() => setFamily(id)}>
                    {tx(families[id])}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="filters__group">
              <legend className="mono filters__legend">{tx(catalogUi.filterConcentration)}</legend>
              <div className="chips">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={concentration === 'all'}
                  onClick={() => setConcentration('all')}
                >
                  {tx(catalogUi.all)}
                </button>
                {concentrationIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="chip"
                    aria-pressed={concentration === id}
                    onClick={() => setConcentration(id)}
                  >
                    {tx(concentrations[id].name)}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="filters__sort">
              <span className="mono filters__legend">{tx(catalogUi.sort)}</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                <option value="featured">{tx(catalogUi.sortFeatured)}</option>
                <option value="price-asc">{tx(catalogUi.sortPriceAsc)}</option>
                <option value="price-desc">{tx(catalogUi.sortPriceDesc)}</option>
              </select>
            </label>
          </div>

          <p className="mono catalog__count" aria-live="polite">
            {visible.length} {tx(catalogUi.results)}
          </p>

          {visible.length ? (
            <div className="catalog">
              {visible.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="catalog__empty">
              <p>{tx(catalogUi.empty)}</p>
              {filtered ? (
                <button
                  type="button"
                  className="link-arrow"
                  onClick={() => {
                    setFamily('all')
                    setConcentration('all')
                  }}
                >
                  <span>{tx(catalogUi.clear)}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
