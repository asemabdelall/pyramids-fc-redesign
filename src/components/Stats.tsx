import { honours } from '../data/club'
import { useI18n } from '../i18n/I18n'
import CountUp from './CountUp'
import Reveal from './Reveal'

export default function Stats() {
  const { t } = useI18n()
  const items = [
    { n: 2008, l: t('statFounded') },
    { n: honours.filter((h) => h.win).length, l: t('statMajor'), pad: 2 },
    { n: honours.filter((h) => h.win && h.year === '2025').length, l: t('stat2025'), pad: 2 },
    { n: honours.filter((h) => +h.year >= 2020).length, l: t('statFinals'), pad: 2 },
  ]
  return (
    <div className="stats">
      {items.map((s, i) => (
        <Reveal key={s.l} delay={i * 80} className="stat">
          <b className="display"><CountUp to={s.n} pad={s.pad} /></b>
          <span>{s.l}</span>
        </Reveal>
      ))}
    </div>
  )
}
