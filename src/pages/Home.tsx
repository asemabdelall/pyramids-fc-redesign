import { Link } from 'react-router-dom'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { credit } from '../data/photos'
import { honours } from '../data/club'
import MatchCard from '../components/MatchCard'
import HonoursBlock from '../components/HonoursBlock'
import SectionHead from '../components/SectionHead'
import Squad from '../components/Squad'
import NewsList from '../components/NewsList'
import Signup from '../components/Signup'
import Marquee from '../components/Marquee'
import Stats from '../components/Stats'
import Reveal from '../components/Reveal'
import Peak from '../components/Peak'

export default function Home() {
  const { t, b } = useI18n()
  const c = credit('stadium')
  const titles2025 = honours.filter((h) => h.year === '2025')
  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden>
          <img className="duo" src="./photos/stadium.jpg" alt="" width={1280} height={960} fetchPriority="high" />
        </div>
        <img className="hero-crest" src="./crest.png" alt="" width={240} height={240} />
        <div className="container hero-body">
          <div className="hero-meta rise" style={{ animationDelay: '100ms' }}>
            <Peak /> {t('heroMeta')} <span className="sep" /> {t('season')}
          </div>
          <h1 className="display hero-title">
            <span className="mask"><span style={{ animationDelay: '180ms' }}>{t('heroA')}</span></span>{' '}
            <span className="mask"><span className="sky" style={{ animationDelay: '300ms' }}>{t('heroB')}</span></span>
          </h1>
          <div className="hero-foot">
            <p className="rise" style={{ animationDelay: '520ms' }}>{t('heroSub')}</p>
            <div className="hero-actions rise" style={{ animationDelay: '620ms' }}>
              <Link to="/matches" className="btn btn-sky">{t('matchCentre')} <ArrowRight className="flip" /></Link>
              <Link to="/club" className="btn btn-ghost">{t('clubStory')}</Link>
            </div>
          </div>
        </div>
        <div className="hero-ribbon rise" style={{ animationDelay: '760ms' }}>
          <div className="container">
            {titles2025.map((h) => (
              <div key={h.title.en}>
                <span>{h.year}</span>
                <b>{b(h.title)}</b>
              </div>
            ))}
            <span className="scroll-cue" aria-hidden><ArrowDown /> {t('scroll')}</span>
          </div>
        </div>
        {c && <a className="photo-credit" href={c.page} target="_blank" rel="noreferrer">{t('stadiumCaption')} · <bdi>{c.author}</bdi></a>}
      </section>

      <section className="container match-wrap">
        <MatchCard />
      </section>

      <Marquee />

      <section className="section container">
        <SectionHead idx="01" title={t('cabinet')} sub={t('honoursSub')} />
        <HonoursBlock />
      </section>

      <section className="section squad-sec">
        <div className="container">
          <SectionHead
            idx="02"
            title={t('squadTitle')}
            sub={t('squadSub')}
            action={<Link to="/team" className="btn btn-ghost btn-sm">{t('fullSquad')} <ArrowRight className="flip" /></Link>}
          />
          <Squad variant="rail" />
        </div>
      </section>

      <section className="section container">
        <Stats />
      </section>

      <section className="section container">
        <SectionHead
          idx="03"
          title={t('latest')}
          action={<Link to="/news" className="btn btn-ghost btn-sm">{t('allNews')} <ArrowRight className="flip" /></Link>}
        />
        <NewsList />
      </section>

      <section className="section container">
        <div className="about">
          <Reveal className="about-art">
            <Peak className="about-peak" />
            <img src="./crest.png" alt="Pyramids FC crest" width={240} height={240} loading="lazy" />
          </Reveal>
          <Reveal className="about-copy" delay={120}>
            <span className="eyebrow">(04)</span>
            <h2 className="display">{t('storyTitle')}</h2>
            <p className="lede">{t('storyLede')}</p>
            <p>{t('storyBody')}</p>
            <Link to="/club" className="btn btn-ghost">{t('clubStory')} <ArrowRight className="flip" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <Signup />
      </section>
    </>
  )
}
