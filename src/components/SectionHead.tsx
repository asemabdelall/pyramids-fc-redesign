import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function SectionHead({ idx, title, sub, action }: { idx?: string; title: string; sub?: string; action?: ReactNode }) {
  return (
    <Reveal className="head">
      <div>
        {idx && <span className="eyebrow">({idx})</span>}
        <h2 className="display">{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </Reveal>
  )
}
