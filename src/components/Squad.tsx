import { useState } from 'react'
import { squad } from '../data/club'
import { useI18n } from '../i18n/I18n'
import type { Key } from '../i18n/dict'
import PlayerCard from './PlayerCard'

const POS = ['all', 'GK', 'DF', 'MF', 'FW'] as const

export default function Squad() {
  const { t } = useI18n()
  const [f, setF] = useState<(typeof POS)[number]>('all')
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
      <div className="squad">
        {list.map((p) => <PlayerCard key={p.name.en} p={p} />)}
      </div>
    </>
  )
}
