import PolicyPage from '../components/PolicyPage'
import { shippingSections, supportUi } from '../lib/support'

export default function Shipping() {
  return (
    <PolicyPage
      eyebrow={supportUi.shippingEyebrow}
      title={supportUi.shippingTitle}
      lead={supportUi.shippingLead}
      sections={shippingSections}
    />
  )
}
