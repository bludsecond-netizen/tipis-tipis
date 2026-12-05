import PolicyPage from '../components/PolicyPage'
import { supportUi, termsSections, termsUpdated } from '../lib/support'

export default function Terms() {
  return (
    <PolicyPage
      eyebrow={supportUi.termsEyebrow}
      title={supportUi.termsTitle}
      lead={supportUi.termsLead}
      sections={termsSections}
      updated={termsUpdated}
    />
  )
}
