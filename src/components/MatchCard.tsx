import { Link } from 'react-router-dom'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import Countdown from './Countdown'
import { Arrow } from './Icons'

export const upcoming = () => fixtures.filter((f) => !f.result).sort((a, b) => +new Date(a.date) - +new Date(b.date))

export default function MatchCard() {
  const { t, b, lang } = useI18n()
  const m = upcoming()[0]
  const d = new Date(m.date)
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' })
  const us = (
    <div className="team">
      <img src="./crest.png" alt="" />
      <span className="n display">{lang === 'en' ? 'Pyramids' : 'بيراميدز'}</span>
    </div>
  )
  const them = (
    <div className="team">
      <div className="opp-badge">{b(m.opp).slice(0, 1)}</div>
      <span className="n display">{b(m.opp)}</span>
    </div>
  )
  return (
    <article className="match" data-cursor>
      <img className="watermark" src="./crest.png" alt="" />
      <div className="l">
        <div className="row-between">
          <span className="mono sky">{b(m.comp)}</span>
          <span className={`mono fx`} style={{ all: 'unset' }}>
            <span className={`mono`} style={{ padding: '6px 12px', borderRadius: 999, background: m.home ? 'var(--sky)' : 'transparent', color: m.home ? 'var(--ink)' : 'inherit', boxShadow: m.home ? 'none' : 'inset 0 0 0 1px var(--line)' }}>
              {m.home ? t('home') : t('away')}
            </span>
          </span>
        </div>
        <div className="teams">
          {m.home ? us : them}
          <span className="vs">{t('vs')}</span>
          {m.home ? them : us}
        </div>
        <p className="muted">{fmt.format(d)} · {b(m.venue)}</p>
      </div>
      <div className="r">
        <span className="mono muted">{t('nextMatch')}</span>
        <Countdown to={m.date} />
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/matches" className="btn">{t('buyTickets')} <Arrow /></Link>
          <Link to="/matches" className="btn ghost">{t('addCalendar')}</Link>
        </div>
      </div>
    </article>
  )
}
