import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { credit } from '../data/photos'
import MatchCard from '../components/MatchCard'
import HonoursBlock from '../components/HonoursBlock'
import SectionHead from '../components/SectionHead'
import Squad from '../components/Squad'
import NewsList from '../components/NewsList'
import Signup from '../components/Signup'

export default function Home() {
  const { t } = useI18n()
  const c = credit('stadium')
  return (
    <>
      <section className="hero">
        <img className="hero-img" src="./photos/stadium.jpg" alt={t('stadiumCaption')} width={1280} height={960} fetchPriority="high" />
        {c && <a className="photo-credit" href={c.page} target="_blank" rel="noreferrer">{t('stadiumCaption')} · <bdi>{c.author}</bdi></a>}
        <div className="container hero-body enter">
          <div className="hero-meta">{t('heroMeta')}</div>
          <h1>{t('heroA')} <span>{t('heroB')}</span></h1>
          <p>{t('heroSub')}</p>
          <div className="hero-actions">
            <Link to="/matches" className="btn btn-primary">{t('matchCentre')}</Link>
            <Link to="/club" className="btn btn-secondary">{t('clubStory')}</Link>
          </div>
        </div>
        <div className="container">
          <MatchCard />
        </div>
      </section>

      <section className="section container">
        <SectionHead title={t('honoursTitle')} sub={t('honoursSub')} />
        <HonoursBlock />
      </section>

      <section className="section container">
        <SectionHead
          title={t('squadTitle')}
          sub={t('squadSub')}
          action={<Link to="/team" className="btn btn-secondary btn-sm">{t('fullSquad')} <ArrowRight className="flip" /></Link>}
        />
        <Squad />
      </section>

      <section className="section container">
        <SectionHead
          title={t('latest')}
          action={<Link to="/news" className="btn btn-secondary btn-sm">{t('allNews')} <ArrowRight className="flip" /></Link>}
        />
        <NewsList />
      </section>

      <section className="section container">
        <div className="split">
          <div>
            <SectionHead title={t('storyTitle')} />
            <p className="lede">{t('storyLede')}</p>
            <p>{t('storyBody')}</p>
            <div style={{ marginTop: 24 }}>
              <Link to="/club" className="btn btn-secondary">{t('clubStory')} <ArrowRight className="flip" /></Link>
            </div>
          </div>
          <img src="./crest.png" alt="Pyramids FC crest" width={240} height={240} style={{ justifySelf: 'center', width: 'min(240px, 60%)' }} loading="lazy" />
        </div>
      </section>

      <section className="section container">
        <Signup />
      </section>
    </>
  )
}
