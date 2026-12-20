import { Trophy, Medal } from 'lucide-react'
import { honours } from '../data/club'
import { useI18n } from '../i18n/I18n'

export default function HonoursBlock() {
  const { t, b } = useI18n()
  const count2025 = honours.filter((h) => h.year === '2025' && h.win).length
  return (
    <div className="honours">
      <div className="honours-lead">
        <img className="crest" src="./crest.png" alt="" />
        <span className="sec" style={{ color: '#c9d6ea' }}>2025</span>
        <div>
          <div className="big">{count2025}</div>
          <h3>{t('in2025')}</h3>
          <p>{t('in2025Sub')}</p>
        </div>
      </div>
      <ul className="trophy-list">
        {honours.map((h) => (
          <li key={h.title.en} className={h.win ? 'win' : ''}>
            <span className="yr">{h.year}</span>
            <span className="t">
              {b(h.title)}
              <small>{b(h.detail)}</small>
            </span>
            {h.win ? <Trophy aria-label="Winner" /> : <Medal aria-label="Runner-up" />}
          </li>
        ))}
      </ul>
    </div>
  )
}
