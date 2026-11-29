import type { CSSProperties, ReactNode } from 'react'
import { useReveal } from '../lib/useReveal'

type RevealProps = {
  children: ReactNode
  /** delay in ms, for staggered sequences */
  delay?: number
  /** `mask` slides a child up from behind a clipped edge (for headings) */
  variant?: 'up' | 'mask'
  className?: string
  as?: 'div' | 'section' | 'li' | 'p' | 'figure'
}

export default function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className,
  as: Tag = 'div',
}: RevealProps) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <Tag
      ref={ref as never}
      className={className}
      data-reveal={variant}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {variant === 'mask' ? <span className="reveal__inner">{children}</span> : children}
    </Tag>
  )
}
