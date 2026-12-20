import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import Countdown from './Countdown'
import Reveal from './Reveal'

export const upcoming = () => fixtures.filter((f) => !f.result).sort((a, b) => +new Date(a.date) - +new Date(b.date))

export default function MatchCard({ showAll = true }: { showAll?: boolean }) {
  const { t, b, lang, locale } = useI18n()
  const m = upcoming()[0]
  const d = new Date(m.date)
  const day = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Cairo' }).format(d)
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(d)
  const us = (
    <div className="side">
      <span className="crest-disc"><img src="./crest.png" alt="" width={72} height={72} /></span>
      <b>{lang === 'en' ? 'Pyramids' : 'بيراميدز'}</b>
    </div>
  )
  const them = (
    <div className="side">
      <span className="crest-disc opp" aria-hidden>{b(m.opp).slice(0, 1)}</span>
      <b>{b(m.opp)}</b>
    </div>
  )
  return (
    <Reveal className="match">
      <article aria-label={t('nextMatch')}>
        <div className="match-top">
          <span className="live-dot" aria-hidden />
          <span>{t('nextMatch')}</span>
          <span className="sep" />
          <span>{b(m.comp)}</span>
          <span className={`chip ${m.home ? 'on' : ''}`}>{m.home ? t('home') : t('away')}</span>
        </div>
        <div className="match-body">
          <div className="fixture">
            {m.home ? us : them}
            <span className="vs">{t('vs')}</span>
            {m.home ? them : us}
          </div>
          <div className="match-meta">
            <div className="when">
              <span>{day}</span>
              <span>{t('kickoff')} {time} · {b(m.venue)}</span>
            </div>
            <Countdown to={m.date} />
            <div className="match-actions">
              <Link to="/matches" className="btn btn-sky">{t('buyTickets')}</Link>
              {showAll && (
                <Link to="/matches" className="btn btn-ghost">
                  {t('allFixtures')} <ArrowRight className="flip" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
