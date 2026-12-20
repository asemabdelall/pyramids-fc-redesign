import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { squad } from '../data/club'
import { useI18n } from '../i18n/I18n'
import type { Key } from '../i18n/dict'
import PlayerCard from './PlayerCard'
import Reveal from './Reveal'

const POS = ['all', 'GK', 'DF', 'MF', 'FW'] as const

/** rail: horizontal scroller for the home page. grid: filterable grid for the team page. */
export default function Squad({ variant = 'grid' }: { variant?: 'rail' | 'grid' }) {
  const { t, lang } = useI18n()
  const [f, setF] = useState<(typeof POS)[number]>('all')
  const rail = useRef<HTMLDivElement>(null)
  const go = (n: number) => {
    const el = rail.current
    if (!el) return
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300
    el.scrollBy({ left: n * (w + 16) * (lang === 'ar' ? -1 : 1), behavior: 'smooth' })
  }

  if (variant === 'rail') {
    return (
      <>
        <div className="rail" ref={rail}>
          {squad.map((p, i) => (
            <Reveal key={p.name.en} delay={i * 80}><PlayerCard p={p} /></Reveal>
          ))}
        </div>
        <div className="rail-ctrl">
          <button onClick={() => go(-1)} aria-label={t('prev')}><ArrowLeft className="flip" /></button>
          <button onClick={() => go(1)} aria-label={t('next')}><ArrowRight className="flip" /></button>
        </div>
      </>
    )
  }

  const list = squad.filter((p) => f === 'all' || p.pos === f)
  return (
    <>
      <div className="filters" role="tablist">
        {POS.map((p) => (
          <button key={p} role="tab" aria-selected={f === p} onClick={() => setF(p)}>
            {t(p as Key)}
          </button>
        ))}
      </div>
      <div className="squad-grid">
        {list.map((p, i) => (
          <Reveal key={p.name.en} delay={i * 60}><PlayerCard p={p} /></Reveal>
        ))}
      </div>
    </>
  )
}
