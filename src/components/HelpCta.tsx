import { supportUi } from '../lib/support'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'
import Reveal from './Reveal'

export default function HelpCta() {
  const { tx } = useI18n()
  return (
    <Reveal className="helpcta">
      <div>
        <p className="helpcta__title">{tx(supportUi.stillQuestions)}</p>
        <p className="helpcta__body">{tx(supportUi.stillQuestionsBody)}</p>
      </div>
      <Link to="/contact" className="btn">
        <span>{tx(supportUi.toContact)}</span>
        <span className="btn__arrow" aria-hidden="true">→</span>
      </Link>
    </Reveal>
  )
}
