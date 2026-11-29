import { useEffect, useRef } from 'react'

type Entry = { el: HTMLElement; factor: number }

const entries = new Set<Entry>()
let frame = 0
let listening = false

function update() {
  frame = 0
  const viewport = window.innerHeight
  for (const { el, factor } of entries) {
    const rect = el.getBoundingClientRect()
    if (rect.bottom < -200 || rect.top > viewport + 200) continue
    const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport
    const shift = Math.max(-1, Math.min(1, offset)) * factor
    el.style.setProperty('--py', `${shift.toFixed(2)}px`)
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

function listen() {
  if (listening) return
  listening = true
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
}

/**
 * Writes a scroll-derived offset into `--py` on the element.
 * One shared scroll listener for every element on the page.
 */
export function useParallax<T extends HTMLElement>(factor = 42) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const entry: Entry = { el, factor }
    entries.add(entry)
    listen()
    schedule()
    return () => {
      entries.delete(entry)
      el.style.removeProperty('--py')
    }
  }, [factor])

  return ref
}
