import { catalogMeta, catalogUi } from '../lib/catalog'
import { useI18n } from '../lib/i18n'

export default function SampleNotice({ compact = false }: { compact?: boolean }) {
  const { tx } = useI18n()
  if (!catalogMeta.sample) return null

  return (
    <aside className={`sample ${compact ? 'sample--compact' : ''}`} role="note">
      <p className="mono sample__label">
        <span className="sample__dot" aria-hidden="true" />
        {tx(catalogUi.sampleTitle)}
      </p>
      <p className="sample__body">{tx(catalogUi.sampleBody)}</p>
    </aside>
  )
}
