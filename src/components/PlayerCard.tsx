import type { squad } from '../data/club'
import { useI18n } from '../i18n/I18n'
import type { Key } from '../i18n/dict'

type P = (typeof squad)[number]

export default function PlayerCard({ p }: { p: P }) {
  const { b, t } = useI18n()
  return (
    <article className="player">
      <img className="duo" src={`./photos/${p.photo}.jpg`} alt={b(p.name)} loading="lazy" width={480} height={600} />
      <span className="pos display" aria-hidden>{p.pos}</span>
      <div className="info">
        <span className="role">{t(`${p.pos}1` as Key)} · {b(p.nat)}</span>
        <h3 className="display">{b(p.name)}</h3>
      </div>
    </article>
  )
}
