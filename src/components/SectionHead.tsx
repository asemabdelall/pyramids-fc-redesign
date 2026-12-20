import type { ReactNode } from 'react'
import Peak from './Peak'

export default function SectionHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="head">
      <div>
        <h2><Peak />{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </div>
  )
}
