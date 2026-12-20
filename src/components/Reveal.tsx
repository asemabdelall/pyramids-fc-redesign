import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../lib/useInView'

type Props = { children: ReactNode; className?: string; delay?: number; style?: CSSProperties; as?: 'div' | 'li' }

export default function Reveal({ children, className = '', delay = 0, style, as: Tag = 'div' }: Props) {
  const [ref, seen] = useInView<HTMLElement>()
  return (
    <Tag ref={ref as never} className={`rv ${seen ? 'in' : ''} ${className}`} style={{ ...style, animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}
