import type { squad } from '../data/club'
import { useI18n } from '../i18n/I18n'
import type { Key } from '../i18n/dict'

type P = (typeof squad)[number]

export default function PlayerCard({ p }: { p: P }) {
  const { b, t } = useI18n()
  return (
    <article className="player">
      <div className="ph">
        <img src={`./photos/${p.photo}.jpg`} alt={b(p.name)} loading="lazy" width={480} height={600} />
      </div>
      <div className="info">
        <h3 className="name">{b(p.name)}</h3>
        <div className="meta">
          <span>{t(`${p.pos}1` as Key)}</span>
          <span>{b(p.nat)}</span>
        </div>
      </div>
    </article>
  )
}
