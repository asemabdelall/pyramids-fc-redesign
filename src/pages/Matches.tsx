import { useState } from 'react'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import MatchCard from '../components/MatchCard'

export default function Matches() {
  const { t, b, locale } = useI18n()
  const [tab, setTab] = useState<'up' | 'res'>('up')
  const list = fixtures
    .filter((f) => (tab === 'up' ? !f.result : f.result))
    .sort((a, c) => (tab === 'up' ? 1 : -1) * (+new Date(a.date) - +new Date(c.date)))
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', timeZone: 'Africa/Cairo' })
  const mon = new Intl.DateTimeFormat(locale, { month: 'short', weekday: 'short', timeZone: 'Africa/Cairo' })
  return (
    <>
      <PageHead title={t('navMatches')} sub={t('pageMatchesSub')} />
      <section className="container" style={{ marginBottom: 48 }}><MatchCard showAll={false} /></section>
      <section className="container">
        <div className="tabs" role="tablist">
          {(['up', 'res'] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
              {k === 'up' ? t('upcoming') : t('results')}
            </button>
          ))}
        </div>
        <div role="tabpanel">
          {list.map((f) => (
            <div key={f.date} className="fx">
              <div className="d">
                <b>{day.format(new Date(f.date))}</b>
                {mon.format(new Date(f.date))}
              </div>
              <div>
                <div className="opp">{t('vs')} {b(f.opp)}</div>
                <div className="comp">{b(f.comp)} · {b(f.venue)}</div>
              </div>
              {f.result ? <span className="score"><bdi dir="ltr">{f.result}</bdi></span> : <span />}
              <span className={`tag ${f.home && !f.result ? 'home' : ''}`}>{f.result ? t('ft') : f.home ? t('home') : t('away')}</span>
            </div>
          ))}
        </div>
        <p className="note">{t('fixtureNote')}</p>
      </section>
    </>
  )
}
