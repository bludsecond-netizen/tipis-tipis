import { useEffect, useState } from 'react'
import Emblem from './Emblem'

const KEY = 'eremoir:entered'

/** Two stone leaves part on first arrival: the act of crossing into the archive. */
export default function EntryVeil() {
  const [state, setState] = useState<'idle' | 'opening' | 'done'>(() => {
    if (sessionStorage.getItem(KEY) === '1') return 'done'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    return 'idle'
  })

  useEffect(() => {
    if (state !== 'idle') return
    const open = window.setTimeout(() => setState('opening'), 950)
    const finish = window.setTimeout(() => {
      sessionStorage.setItem(KEY, '1')
      setState('done')
    }, 2900)
    return () => {
      window.clearTimeout(open)
      window.clearTimeout(finish)
    }
  }, [state])

  if (state === 'done') return null

  return (
    <div className={`entry ${state === 'opening' ? 'is-open' : ''}`} aria-hidden="true">
      <div className="entry__leaf entry__leaf--l" />
      <div className="entry__leaf entry__leaf--r" />
      <div className="entry__sigil">
        <Emblem />
        <p className="mono">EREMOIR · ARCHIVE № 001</p>
      </div>
    </div>
  )
}
