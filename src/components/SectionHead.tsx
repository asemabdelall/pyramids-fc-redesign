import { SplitLines } from './Reveal'
import type { ReactNode } from 'react'

export default function SectionHead({ idx, title, sub, aside }: { idx: string; title: ReactNode; sub?: string; aside?: ReactNode }) {
  return (
    <div className="shead">
      <span className="mono idx">({idx})</span>
      <SplitLines className="display" lines={[title]} />
      {aside ?? (sub && <p>{sub}</p>)}
    </div>
  )
}
