import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import Countdown from './Countdown'

export const upcoming = () => fixtures.filter((f) => !f.result).sort((a, b) => +new Date(a.date) - +new Date(b.date))

export default function MatchCard({ showAll = true }: { showAll?: boolean }) {
  const { t, b, lang, locale } = useI18n()
  const m = upcoming()[0]
  const when = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date(m.date))
  const us = (
    <span className="club">
      <img src="./crest.png" alt="" width={40} height={40} />
      {lang === 'en' ? 'Pyramids' : 'بيراميدز'}
    </span>
  )
  const them = (
    <span className="club">
      <span className="badge" aria-hidden>{b(m.opp).slice(0, 1)}</span>
      {b(m.opp)}
    </span>
  )
  return (
    <article className="match" aria-label={t('nextMatch')}>
      <div>
        <div className="match-top">
          <span>{t('nextMatch')}</span>
          <span aria-hidden>·</span>
          <span>{b(m.comp)}</span>
          <span className={`tag ${m.home ? 'home' : ''}`}>{m.home ? t('home') : t('away')}</span>
        </div>
        <div className="fixture">
          {m.home ? us : them}
          <span className="vs">{t('vs')}</span>
          {m.home ? them : us}
        </div>
        <p className="when">{when} · {b(m.venue)}</p>
      </div>
      <div>
        <Countdown to={m.date} />
        <div className="match-actions">
          <Link to="/matches" className="btn btn-primary btn-sm">{t('buyTickets')}</Link>
          {showAll && (
            <Link to="/matches" className="btn btn-secondary btn-sm">
              {t('allFixtures')} <ArrowRight className="flip" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
