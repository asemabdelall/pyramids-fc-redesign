import { motion } from 'framer-motion'
import { useState } from 'react'
import { fixtures } from '../data/club'
import { useI18n } from '../i18n/I18n'
import PageHero from '../components/PageHero'
import MatchCard from '../components/MatchCard'

export default function Matches() {
  const { t, b, lang } = useI18n()
  const [tab, setTab] = useState<'up' | 'res'>('up')
  const list = fixtures
    .filter((f) => (tab === 'up' ? !f.result : f.result))
    .sort((a, c) => (tab === 'up' ? 1 : -1) * (+new Date(a.date) - +new Date(c.date)))
  const day = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', timeZone: 'Africa/Cairo' })
  const mon = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short', weekday: 'short', timeZone: 'Africa/Cairo' })
  return (
    <>
      <PageHero idx="MATCHES" title={t('navMatches')} sub={t('pageMatchesSub')} />
      <section className="wrap" style={{ paddingBottom: 80 }}><MatchCard /></section>
      <section className="wrap">
        <div className="tabs" role="tablist">
          {(['up', 'res'] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
              {tab === k && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              {k === 'up' ? t('upcoming') : t('results')}
            </button>
          ))}
        </div>
        <div>
          {list.map((f, i) => (
            <motion.div key={tab + i} className="fx" initial={{ opacity: 0, x: lang === 'ar' ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <div className="d">
                <b className="display">{day.format(new Date(f.date))}</b>
                <span className="mono muted">{mon.format(new Date(f.date))}</span>
              </div>
              <div>
                <span className="mono sky">{b(f.comp)}</span>
                <div className="opp">{t('vs')} {b(f.opp)}</div>
                <span className="muted">{b(f.venue)}</span>
              </div>
              {f.result ? <span className="score display">{f.result}</span> : <span />}
              <span className={`tag mono ${f.home ? 'h' : ''}`}>{f.result ? t('ft') : f.home ? t('home') : t('away')}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
