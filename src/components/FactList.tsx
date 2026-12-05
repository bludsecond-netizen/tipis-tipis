import type { Fact } from '../lib/support'
import { supportUi } from '../lib/support'
import { useI18n } from '../lib/i18n'

/** Definition list of policy facts. Unconfirmed facts render as a labelled pending marker. */
export default function FactList({ facts }: { facts: Fact[] }) {
  const { tx } = useI18n()
  return (
    <dl className="facts">
      {facts.map((fact) => (
        <div key={fact.label.en} className={`facts__row ${fact.value ? '' : 'is-pending'}`}>
          <dt>{tx(fact.label)}</dt>
          <dd>
            {fact.value ? (
              tx(fact.value)
            ) : (
              <>
                <span className="pending mono">{tx(supportUi.pending)}</span>
                <span className="facts__hint">{tx(fact.hint)}</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
