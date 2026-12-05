import { brand, nav, type Lang } from '../lib/brand'
import { cartCopy } from '../lib/cart-copy'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import Emblem from './Emblem'

const LANGS: Lang[] = ['en', 'id']

export default function Footer() {
  const { t, tx, lang, setLang } = useI18n()

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Emblem className="footer__mark" />
            <p className="footer__word">{brand.name}</p>
            <p className="footer__tagline">{t('prelaunch')}</p>
            <p className="mono footer__coords">
              {brand.location} · {brand.year}
            </p>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <p className="eyebrow">{t('footerNav')}</p>
              <ul className="footer__list">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{t(item.key)}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/cart">{tx(cartCopy.navCart)}</Link>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <p className="eyebrow">{t('footerStatus')}</p>
              <p className="footer__note">{t('footerNote')}</p>
              <div className="lang lang--footer" role="group" aria-label={t('language')}>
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
            </div>
          </div>
        </div>

        <div className="footer__base">
          <p className="mono">{t('footerRights')}</p>
          <p className="mono">
            {brand.name} — {t('prelaunch')}
          </p>
        </div>
      </div>
    </footer>
  )
}
