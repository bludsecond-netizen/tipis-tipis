import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useI18n } from '../lib/i18n'
import { usePrefersReducedMotion } from '../lib/useReveal'

const BottleScene = lazy(() => import('./BottleScene'))

export default function Bottle3D() {
  const { t } = useI18n()
  const hostRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [failed, setFailed] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const host = hostRef.current
    if (!host || near) return
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '500px' },
    )
    io.observe(host)
    return () => io.disconnect()
  }, [near])

  const interactive = near && !failed && !reduced

  return (
    <div className="vessel__stage" ref={hostRef}>
      <div className="vessel__glow" aria-hidden="true" />
      {interactive ? (
        <Suspense fallback={<Fallback label={t('vesselAlt')} />}>
          <BottleScene onFail={() => setFailed(true)} />
        </Suspense>
      ) : (
        <Fallback label={t('vesselAlt')} />
      )}
      <p className="vessel__cap mono">{t('vesselCap')}</p>
      <p className="vessel__hint mono">
        {interactive ? t('dragHint') : t('vesselDrag')}
      </p>
    </div>
  )
}

function Fallback({ label }: { label: string }) {
  return (
    <div className="vessel__fallback">
      <img src="/img/bottle.jpg" alt={label} width={880} height={1184} loading="lazy" decoding="async" />
    </div>
  )
}
