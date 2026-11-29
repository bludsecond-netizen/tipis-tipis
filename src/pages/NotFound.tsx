import Emblem from '../components/Emblem'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <section className="missing">
      <div className="shell missing__inner">
        <Emblem className="missing__mark" />
        <p className="mono missing__code">404 · ARCHIVE</p>
        <h1 className="missing__title">{t('notFound')}</h1>
        <p className="missing__body">{t('notFoundBody')}</p>
        <Link to="/" className="btn">
          <span>{t('notFoundCta')}</span>
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  )
}
