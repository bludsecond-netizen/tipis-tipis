import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../lib/useReveal'

type Mote = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  alpha: number
}

/** Slow atmospheric dust. Drawn once when motion is reduced. */
export default function Dust() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    let width = 0
    let height = 0
    let motes: Mote[] = []
    let frame = 0
    let last = 0
    let pointerX = 0
    let pointerY = 0

    const seed = () => {
      const count = window.innerWidth < 720 ? 42 : 86
      motes = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.4 + Math.random() * 1.5,
        vy: 0.004 + Math.random() * 0.012,
        vx: (Math.random() - 0.5) * 0.006,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.06 + Math.random() * 0.26,
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      draw(0)
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const t = time / 1000
      for (const mote of motes) {
        const y = ((mote.y - t * mote.vy) % 1 + 1) % 1
        const drift = Math.sin(t * 0.28 + mote.phase) * 0.014 + mote.vx * t
        const x = ((mote.x + drift + pointerX * 0.01) % 1 + 1) % 1
        const alpha = mote.alpha * (0.65 + 0.35 * Math.sin(t * 0.7 + mote.phase))
        context.beginPath()
        context.arc(x * width, y * height + pointerY * 0.012, mote.r, 0, Math.PI * 2)
        context.fillStyle = `rgba(212, 200, 184, ${alpha.toFixed(3)})`
        context.fill()
      }
    }

    const loop = (time: number) => {
      // cap to ~40fps: atmosphere, not a game
      if (time - last > 24) {
        draw(time)
        last = time
      }
      frame = requestAnimationFrame(loop)
    }

    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const onVisibility = () => {
      cancelAnimationFrame(frame)
      if (!document.hidden && !reduced) frame = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      frame = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className="dust" aria-hidden="true" />
}
