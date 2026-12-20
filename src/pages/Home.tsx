import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { squad, stats } from '../data/club'
import { useI18n } from '../i18n/I18n'
import type { Key } from '../i18n/dict'
import Peaks from '../components/Peaks'
import Marquee from '../components/Marquee'
import MatchCard from '../components/MatchCard'
import Honours from '../components/Honours'
import Counter from '../components/Counter'
import SectionHead from '../components/SectionHead'
import PlayerCard from '../components/PlayerCard'
import NewsBento from '../components/NewsBento'
import Manifesto from '../components/Manifesto'
import Join from '../components/Join'
import { FadeUp } from '../components/Reveal'
import { Arrow } from '../components/Icons'

const ease = [0.22, 1, 0.36, 1] as const

function Hero({ ready }: { ready: boolean }) {
  const { t } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 220])
  const crestY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const crestR = useTransform(scrollYProgress, [0, 1], [0, 18])
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.3)
  const gx = useSpring(useTransform(mx, (v) => `${v * 100 - 30}vw`), { stiffness: 60, damping: 20 })
  const gy = useSpring(useTransform(my, (v) => `${v * 100 - 30}vh`), { stiffness: 60, damping: 20 })

  return (
    <section
      ref={ref}
      className="hero wrap"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth)
        my.set(e.clientY / window.innerHeight)
      }}
    >
      <div className="sky-bg" />
      <motion.div className="glow" style={{ left: gx, top: gy }} />
      {ready && <Peaks className="peaks" intro />}
      <motion.img
        className="crest-float"
        src="./crest.png"
        alt=""
        style={{ y: crestY, rotate: crestR }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.4, ease, delay: 0.6 }}
      />
      <motion.div style={{ y: titleY }}>
        <motion.span className="kicker mono" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease, delay: 0.3 }}>
          <i>★</i> {t('heroKicker')}
        </motion.span>
        <h1 className="title display">
          {[t('heroLine1'), t('heroLine2')].map((l, i) => (
            <span className="line" key={i}>
              <motion.span
                style={{ display: 'block' }}
                className={i === 0 ? 'outline' : ''}
                initial={{ y: '105%' }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 1.3, ease, delay: 0.15 + i * 0.12 }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="meta" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.9 }}>
          <p>{t('heroSub')}</p>
          <div className="ctas">
            <a href="#match" className="btn">{t('heroCta')} <Arrow /></a>
            <Link to="/club" className="btn ghost">{t('heroCta2')}</Link>
          </div>
          <div className="scroll-cue mono muted">{t('scroll')}<span /></div>
        </motion.div>
      </motion.div>
    </section>
  )
}

const POS = ['all', 'GK', 'DF', 'MF', 'FW'] as const

function SquadSection() {
  const { t } = useI18n()
  const [f, setF] = useState<(typeof POS)[number]>('all')
  const list = squad.filter((p) => f === 'all' || p.pos === f)
  return (
    <section className="section wrap" aria-label={t('squadTitle')}>
      <SectionHead
        idx="03"
        title={t('squadTitle')}
        aside={<Link to="/team" className="btn ghost">{t('fullSquad')} <Arrow /></Link>}
      />
      <div className="filters" role="tablist">
        {POS.map((p) => (
          <button key={p} role="tab" aria-selected={f === p} className={`chip ${f === p ? 'on' : ''}`} onClick={() => setF(p)}>
            {t(p as Key)}
          </button>
        ))}
      </div>
      <motion.div className="squad-rail" layout>
        {list.map((p, i) => <PlayerCard key={p.name.en} p={p} i={i} />)}
      </motion.div>
    </section>
  )
}

export default function Home({ ready }: { ready: boolean }) {
  const { t, b, lang } = useI18n()
  const mq = lang === 'en'
    ? ['Champions of Africa', 'Super Cup 2025', 'FIFA title 2025', 'Egypt Cup 2024', 'Built to rise']
    : ['أبطال أفريقيا', 'السوبر الأفريقي 2025', 'لقب فيفا 2025', 'كأس مصر 2024', 'بُنينا لنعلو']
  return (
    <>
      <Hero ready={ready} />
      <Marquee items={mq} />

      <section id="match" className="section wrap" aria-label={t('nextMatch')}>
        <SectionHead idx="01" title={t('nextMatch')} sub={t('pageMatchesSub')} />
        <FadeUp><MatchCard /></FadeUp>
      </section>

      <Honours />

      <section className="section wrap">
        <div className="stats">
          {stats.map((s, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <b className="display">{i === 0 ? <Counter to={s.value} /> : <><Counter to={s.value} />{s.suffix}</>}</b>
              <span className="mono muted">{b(s.label)}</span>
            </FadeUp>
          ))}
        </div>
      </section>

      <SquadSection />

      <section className="section wrap" aria-label={t('latestNews')}>
        <SectionHead idx="04" title={t('latestNews')} aside={<Link to="/news" className="btn ghost">{t('allNews')} <Arrow /></Link>} />
        <NewsBento />
      </section>

      <section className="section wrap">
        <span className="mono sky" style={{ display: 'block', marginBottom: 32 }}>(05) {t('storyTitle')}</span>
        <Manifesto key={lang} text={t('manifesto')} />
        <div style={{ marginTop: 48 }}><Link to="/club" className="btn">{t('heroCta2')} <Arrow /></Link></div>
      </section>

      <Join />
    </>
  )
}
