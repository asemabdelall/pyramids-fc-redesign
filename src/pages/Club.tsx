import { timeline } from '../data/club'
import { credit } from '../data/photos'
import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import SectionHead from '../components/SectionHead'
import HonoursBlock from '../components/HonoursBlock'
import Stats from '../components/Stats'
import Reveal from '../components/Reveal'

export default function Club() {
  const { t, b } = useI18n()
  const st = credit('stadium')
  return (
    <>
      <PageHead idx="05" title={t('navClub')} sub={t('pageClubSub')} img="stadium" />

      <section className="container page-body">
        <div className="club-intro">
          <Reveal>
            <p className="lede big-lede">{t('storyLede')}</p>
          </Reveal>
          <Reveal delay={100} className="club-facts">
            <p>{t('storyBody')}</p>
            <dl>
              <div><dt>{t('coach')}</dt><dd>{t('coachName')}</dd></div>
              <div><dt>{t('stadium')}</dt><dd>{t('stadiumName')}</dd></div>
              <div>
                <dt>{t('colors')}</dt>
                <dd className="swatches">
                  <i style={{ background: '#1a365c' }} /><i style={{ background: '#7ca4d8' }} /><i style={{ background: '#ffffff' }} />
                  {t('colorsVal')}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section container">
        <Stats />
      </section>

      <section className="section container">
        <SectionHead idx="01" title={t('timelineTitle')} />
        <ol className="timeline">
          {timeline.map((s, i) => (
            <Reveal as="li" key={s.year} delay={i * 60} className={`tl ${i === timeline.length - 1 ? 'now' : ''}`}>
              <span className="yr display">{s.year}</span>
              <div>
                <h3>{b(s.title)}</h3>
                <p>{b(s.body)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section container">
        <Reveal>
          <figure className="figure">
            <img className="duo-soft" src="./photos/stadium.jpg" alt={t('stadiumCaption')} width={1280} height={960} loading="lazy" />
            <figcaption>
              <b className="display">{t('stadiumName')}</b>
              {st && <a href={st.page} target="_blank" rel="noreferrer"><bdi>{st.author}</bdi>, {st.license}</a>}
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="section container">
        <SectionHead idx="02" title={t('cabinet')} sub={t('honoursSub')} />
        <HonoursBlock />
      </section>
    </>
  )
}
