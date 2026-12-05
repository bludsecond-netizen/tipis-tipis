import { useEffect, useState } from 'react'
import { brand, nav, type Lang } from '../lib/brand'
import { useCart } from '../lib/cart'
import { cartCopy } from '../lib/cart-copy'
import { useI18n } from '../lib/i18n'
import { Link, useRouter } from '../lib/router'
import Emblem from './Emblem'

const LANGS: Lang[] = ['en', 'id']

export default function Header() {
  const { t, tx, lang, setLang } = useI18n()
  const { count } = useCart()
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        frame = 0
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  const isActive = (to: string) => path === to || path.startsWith(`${to}/`)

  return (
    <>
      <a className="skip" href="#main">
        {t('skip')}
      </a>

      <header className={`masthead ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="masthead__bar">
          <Link to="/" className="masthead__brand" aria-label={`${brand.name} — home`}>
            <Emblem className="masthead__mark" />
            <span className="masthead__word">{brand.name}</span>
          </Link>

          <nav className="masthead__nav" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="masthead__link"
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="masthead__end">
            <Link
              to="/cart"
              className="masthead__cart"
              aria-current={path === '/cart' ? 'page' : undefined}
              aria-label={`${tx(cartCopy.navCart)}${count ? ` — ${count} ${tx(cartCopy.cartCount)}` : ''}`}
            >
              <svg className="masthead__cart-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 8h11l-1 12h-9z" />
                <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
              </svg>
              <span className="masthead__cart-label">{tx(cartCopy.navCart)}</span>
              {count ? (
                <span className="masthead__cart-count" aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </Link>
            <div className="lang" role="group" aria-label={t('language')}>
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="lang__btn"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="masthead__toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? t('close') : t('menu')}</span>
              <span className="masthead__burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label={t('menu')}>
          <div className="menu__inner">
            <nav className="menu__nav" aria-label="Primary">
              {nav.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="menu__link"
                  style={{ animationDelay: `${120 + index * 70}ms` }}
                >
                  <span className="menu__roman mono">{String(index + 1).padStart(2, '0')}</span>
                  {t(item.key)}
                </Link>
              ))}
            </nav>
            <div className="menu__foot">
              <p className="mono">
                {brand.name} · {brand.location} · {brand.year}
              </p>
              <p className="mono menu__note">{t('prelaunch')}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
