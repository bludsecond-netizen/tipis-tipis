import { useMemo, useState, type FormEvent } from 'react'
import AddToCart from '../components/AddToCart'
import Emblem from '../components/Emblem'
import PageIntro from '../components/PageIntro'
import { useCart } from '../lib/cart'
import { cartCopy, orderLabels } from '../lib/cart-copy'
import { lineTotal, MAX_QTY_PER_LINE, type CartLine } from '../lib/cart-state'
import { shopWhatsApp } from '../lib/commerce'
import { useI18n } from '../lib/i18n'
import { formatIdr } from '../lib/money'
import { Link } from '../lib/router'
import { SHOW_SAMPLE_PRODUCTS, sampleProducts } from '../lib/sample-products'
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  makeOrderRef,
  normalizeWhatsAppNumber,
  type CheckoutDetails,
} from '../lib/whatsapp'

type Field = keyof CheckoutDetails
const REQUIRED: Exclude<Field, 'note'>[] = ['name', 'phone', 'city', 'address']

const emptyDetails: CheckoutDetails = { name: '', phone: '', city: '', address: '', note: '' }

export default function Cart() {
  const { tx } = useI18n()
  const { cart, count, subtotal, setQuantity, remove, clear } = useCart()
  const [details, setDetails] = useState<CheckoutDetails>(emptyDetails)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [sent, setSent] = useState<{ ref: string; url: string } | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const isEmpty = cart.lines.length === 0

  const validate = (values: CheckoutDetails) => {
    const next: Partial<Record<Field, string>> = {}
    if (!values.name.trim()) next.name = tx(cartCopy.errName)
    if (!normalizeWhatsAppNumber(values.phone)) next.phone = tx(cartCopy.errPhone)
    if (!values.city.trim()) next.city = tx(cartCopy.errCity)
    if (values.address.trim().length < 8) next.address = tx(cartCopy.errAddress)
    return next
  }

  const update = (field: Field, value: string) => {
    setDetails((d) => ({ ...d, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
    if (sent) setSent(null)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!shopWhatsApp || isEmpty) return
    const found = validate(details)
    setErrors(found)
    const firstBad = REQUIRED.find((f) => found[f])
    if (firstBad) {
      document.getElementById(`co-${firstBad}`)?.focus()
      return
    }
    const ref = makeOrderRef()
    const url = buildWhatsAppUrl(shopWhatsApp, buildOrderMessage(cart, details, ref, orderLabels))
    window.open(url, '_blank', 'noopener')
    setSent({ ref, url })
  }

  const fieldProps = (field: Field) => ({
    id: `co-${field}`,
    name: field,
    value: details[field],
    onChange: (e: { target: { value: string } }) => update(field, e.target.value),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `co-${field}-err` : undefined,
  })

  const fieldError = (field: Field) =>
    errors[field] ? (
      <span className="field__error" id={`co-${field}-err`}>
        {errors[field]}
      </span>
    ) : null

  const itemsLabel = useMemo(() => `${count} ${tx(cartCopy.cartCount)}`, [count, tx])

  return (
    <>
      <PageIntro
        eyebrow={tx(cartCopy.eyebrow)}
        title={tx(cartCopy.title)}
        lead={tx(cartCopy.lead)}
        note={isEmpty ? tx(cartCopy.savedNote) : `${itemsLabel} · ${tx(cartCopy.savedNote)}`}
      />

      <section className="section section--tight">
        <div className="shell">
          {isEmpty ? (
            <div className="placeholder cart-empty">
              <Emblem className="placeholder__mark" />
              <p className="placeholder__title">{tx(cartCopy.emptyTitle)}</p>
              <p className="cart-empty__body">{tx(cartCopy.emptyBody)}</p>
              <Link to="/collection" className="link-arrow">
                <span>{tx(cartCopy.emptyCta)}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <div className="cart">
              <div className="cart__lines">
                <div className="cart__head mono" aria-hidden="true">
                  <span>{tx(cartCopy.colItem)}</span>
                  <span>{tx(cartCopy.colQty)}</span>
                  <span>{tx(cartCopy.colTotal)}</span>
                </div>
                <ul className="cart__list">
                  {cart.lines.map((line) => (
                    <CartRow
                      key={line.key}
                      line={line}
                      onQty={(qty) => {
                        setQuantity(line.key, qty)
                        setSent(null)
                      }}
                      onRemove={() => {
                        remove(line.key)
                        setSent(null)
                      }}
                    />
                  ))}
                </ul>
                <div className="cart__tools">
                  <button
                    type="button"
                    className="cart__clear mono"
                    onClick={() => {
                      if (confirmClear) {
                        clear()
                        setSent(null)
                        setConfirmClear(false)
                      } else {
                        setConfirmClear(true)
                      }
                    }}
                    onBlur={() => setConfirmClear(false)}
                  >
                    {confirmClear ? tx(cartCopy.clearConfirm) : tx(cartCopy.clear)}
                  </button>
                  <p className="mono cart__max">{tx(cartCopy.maxQty)}</p>
                </div>
              </div>

              <aside className="cart__aside" aria-labelledby="cart-summary">
                <div className="cart__summary">
                  <h2 className="eyebrow" id="cart-summary">
                    {tx(cartCopy.summary)}
                  </h2>
                  <dl className="cart__sums">
                    <div>
                      <dt>{tx(cartCopy.subtotal)}</dt>
                      <dd>{formatIdr(subtotal)}</dd>
                    </div>
                    <div>
                      <dt>{tx(cartCopy.shipping)}</dt>
                      <dd className="cart__muted">{tx(cartCopy.shippingValue)}</dd>
                    </div>
                    <div className="cart__grand">
                      <dt>{tx(cartCopy.totalLabel)}</dt>
                      <dd>{formatIdr(subtotal)}</dd>
                    </div>
                  </dl>
                </div>

                <form className="checkout" onSubmit={onSubmit} noValidate>
                  <h2 className="eyebrow">{tx(cartCopy.detailsTitle)}</h2>
                  <label className="field">
                    <span className="field__label">{tx(cartCopy.fieldName)}</span>
                    <input {...fieldProps('name')} autoComplete="name" required />
                    {fieldError('name')}
                  </label>
                  <label className="field">
                    <span className="field__label">{tx(cartCopy.fieldPhone)}</span>
                    <input
                      {...fieldProps('phone')}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="0812 3456 7890"
                      required
                    />
                    {fieldError('phone')}
                  </label>
                  <label className="field">
                    <span className="field__label">{tx(cartCopy.fieldCity)}</span>
                    <input {...fieldProps('city')} autoComplete="address-level2" required />
                    {fieldError('city')}
                  </label>
                  <label className="field">
                    <span className="field__label">{tx(cartCopy.fieldAddress)}</span>
                    <textarea {...fieldProps('address')} rows={3} autoComplete="street-address" required />
                    {fieldError('address')}
                  </label>
                  <label className="field">
                    <span className="field__label">{tx(cartCopy.fieldNote)}</span>
                    <textarea {...fieldProps('note')} rows={2} placeholder={tx(cartCopy.notePlaceholder)} />
                  </label>

                  <button type="submit" className="btn checkout__submit" disabled={!shopWhatsApp}>
                    <span>{tx(cartCopy.checkout)}</span>
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <p className="checkout__hint">
                    {shopWhatsApp ? tx(cartCopy.checkoutHint) : tx(cartCopy.notConfigured)}
                  </p>

                  {sent ? (
                    <div className="checkout__sent" role="status">
                      <p className="checkout__sent-title">{tx(cartCopy.sentTitle)}</p>
                      <p className="checkout__sent-body">
                        {tx(cartCopy.sentBody)} <strong className="checkout__ref">{sent.ref}</strong>
                      </p>
                      <div className="checkout__sent-actions">
                        <a className="link-arrow" href={sent.url} target="_blank" rel="noopener noreferrer">
                          <span>{tx(cartCopy.sentReopen)}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                        <button
                          type="button"
                          className="cart__clear mono"
                          onClick={() => {
                            clear()
                            setSent(null)
                            setDetails(emptyDetails)
                          }}
                        >
                          {tx(cartCopy.sentClear)}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </form>
              </aside>
            </div>
          )}

          {SHOW_SAMPLE_PRODUCTS ? (
            <div className="samples">
              <div className="samples__head">
                <p className="eyebrow">{tx(cartCopy.sampleTitle)}</p>
                <p className="mono samples__note">{tx(cartCopy.sampleNote)}</p>
              </div>
              <ul className="samples__list">
                {sampleProducts.map((item) => (
                  <li key={item.productId} className="samples__item">
                    {item.image ? <img src={item.image} alt="" loading="lazy" /> : null}
                    <div className="samples__meta">
                      <p className="samples__name">{item.name}</p>
                      <p className="mono">
                        {item.variantLabel} · {formatIdr(item.priceIdr)}
                      </p>
                    </div>
                    <AddToCart item={item} showViewLink={false} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}

function CartRow({
  line,
  onQty,
  onRemove,
}: {
  line: CartLine
  onQty: (qty: number) => void
  onRemove: () => void
}) {
  const { tx } = useI18n()
  return (
    <li className="cart-row">
      <div className="cart-row__item">
        {line.image ? <img className="cart-row__img" src={line.image} alt="" loading="lazy" /> : null}
        <div>
          <p className="cart-row__name">{line.name}</p>
          <p className="mono cart-row__meta">
            {line.variantLabel ? `${line.variantLabel} · ` : ''}
            {formatIdr(line.priceIdr)} {tx(cartCopy.each)}
          </p>
          <button type="button" className="cart-row__remove mono" onClick={onRemove}>
            {tx(cartCopy.remove)}
            <span className="sr-only"> {line.name}</span>
          </button>
        </div>
      </div>
      <div className="stepper" role="group" aria-label={`${tx(cartCopy.colQty)} — ${line.name}`}>
        <button
          type="button"
          className="stepper__btn"
          onClick={() => onQty(line.qty - 1)}
          aria-label={tx(cartCopy.decrease)}
        >
          −
        </button>
        <span className="stepper__value" aria-live="polite">
          {line.qty}
        </span>
        <button
          type="button"
          className="stepper__btn"
          onClick={() => onQty(line.qty + 1)}
          disabled={line.qty >= MAX_QTY_PER_LINE}
          aria-label={tx(cartCopy.increase)}
        >
          +
        </button>
      </div>
      <p className="cart-row__total">{formatIdr(lineTotal(line))}</p>
    </li>
  )
}
