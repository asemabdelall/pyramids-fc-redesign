import { useState } from 'react'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import MatchCard from '../components/MatchCard'
import Reveal from '../components/Reveal'

export default function Matches() {
  const { t, b, locale } = useI18n()
  const [tab, setTab] = useState<'up' | 'res'>('up')
  const list = fixtures
    .filter((f) => (tab === 'up' ? !f.result : f.result))
    .sort((a, c) => (tab === 'up' ? 1 : -1) * (+new Date(a.date) - +new Date(c.date)))
  const day = new Intl.DateTimeFormat(locale, { day: '2-digit', timeZone: 'Africa/Cairo' })
  const mon = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'Africa/Cairo' })
  const wk = new Intl.DateTimeFormat(locale, { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' })
  return (
    <>
      <PageHead idx="03" title={t('navMatches')} sub={t('pageMatchesSub')} img="stadium" />
      <section className="container match-wrap inner"><MatchCard showAll={false} /></section>
      <section className="container page-body">
        <div className="tabs" role="tablist">
          {(['up', 'res'] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
              {k === 'up' ? t('upcoming') : t('results')}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="fx-list" key={tab}>
          {list.map((f, i) => {
            const d = new Date(f.date)
            return (
              <Reveal key={f.date} delay={i * 60} className="fx">
                <div className="fx-date">
                  <b className="display">{day.format(d)}</b>
                  <span>{mon.format(d)}</span>
                </div>
                <div className="fx-main">
                  <span className="fx-comp">{b(f.comp)}</span>
                  <h3 className="display">{t('vs')} {b(f.opp)}</h3>
                  <span className="fx-venue">{wk.format(d)} · {b(f.venue)}</span>
                </div>
                {f.result ? (
                  <span className="fx-score display"><bdi dir="ltr">{f.result}</bdi></span>
                ) : (
                  <span className={`chip ${f.home ? 'on' : ''}`}>{f.home ? t('home') : t('away')}</span>
                )}
              </Reveal>
            )
          })}
        </div>
        <p className="note">{t('fixtureNote')}</p>
      </section>
    </>
  )
}
