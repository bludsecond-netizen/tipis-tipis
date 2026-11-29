import Emblem from '../components/Emblem'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function Cart() {
  const { t } = useI18n()

  return (
    <>
      <PageIntro
        eyebrow={t('cartState')}
        title={t('cartTitle')}
        lead={t('cartBody')}
        note={t('cartState')}
      />

      <section className="section section--tight">
        <div className="shell">
          <Reveal className="placeholder">
            <Emblem className="placeholder__mark" />
            <p className="placeholder__title">{t('placeholderTitle')}</p>
            <p className="mono placeholder__state">{t('cartState')}</p>
            <Link to="/" className="link-arrow">
              <span>{t('notFoundCta')}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
