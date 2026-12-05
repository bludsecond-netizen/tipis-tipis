import { brand, nav, type Lang } from '../lib/brand'
import { useI18n } from '../lib/i18n'
import { supportUi } from '../lib/support'
import { Link } from '../lib/router'
import Emblem from './Emblem'

const LANGS: Lang[] = ['en', 'id']

const HELP_LINKS = [
  { to: '/faq', key: 'navFaq' },
  { to: '/shipping', key: 'navShipping' },
  { to: '/terms', key: 'navTerms' },
  { to: '/contact', key: 'navContact' },
] as const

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
                  <Link to="/cart">{t('cartTitle')}</Link>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <p className="eyebrow">{tx(supportUi.navHelp)}</p>
              <ul className="footer__list">
                {HELP_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{tx(supportUi[item.key])}</Link>
                  </li>
                ))}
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
