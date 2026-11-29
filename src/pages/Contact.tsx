import Emblem from '../components/Emblem'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

export default function Contact() {
  const { t } = useI18n()

  return (
    <>
      <PageIntro
        eyebrow={t('contactEyebrow')}
        title={t('contactTitle')}
        lead={t('contactBody')}
        note={t('contactState')}
      />

      <section className="section section--tight">
        <div className="shell">
          <Reveal className="placeholder">
            <Emblem className="placeholder__mark" />
            <p className="placeholder__title">{t('placeholderTitle')}</p>
            <p className="mono placeholder__state">{t('contactState')}</p>
            <Link to="/archive" className="link-arrow">
              <span>{t('enterArchive')}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
