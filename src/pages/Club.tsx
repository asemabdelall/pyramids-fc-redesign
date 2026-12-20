import { timeline } from '../data/club'
import { credit } from '../data/photos'
import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import SectionHead from '../components/SectionHead'
import HonoursBlock from '../components/HonoursBlock'

export default function Club() {
  const { t, b } = useI18n()
  const st = credit('stadium')
  return (
    <>
      <PageHead title={t('navClub')} sub={t('pageClubSub')} />
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="split">
          <div>
            <p className="lede">{t('storyLede')}</p>
            <p>{t('storyBody')}</p>
          </div>
          <figure className="figure">
            <img src="./photos/stadium.jpg" alt={t('stadiumCaption')} width={1280} height={960} loading="lazy" />
            <figcaption>
              {t('stadiumCaption')}{st && <> · <a href={st.page} target="_blank" rel="noreferrer"><bdi>{st.author}</bdi>, {st.license}</a></>}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section container">
        <div className="facts">
          <div className="fact">
            <div><span>{t('coach')}</span><b>{t('coachName')}</b></div>
          </div>
          <div className="fact">
            <img src="./photos/stadium.jpg" alt="" />
            <div><span>{t('stadium')}</span><b>{t('stadiumName')}</b></div>
          </div>
          <div className="fact">
            <div className="swatches" aria-hidden><i style={{ background: '#1a365c' }} /><i style={{ background: '#7ca4d8' }} /><i style={{ background: '#ffffff' }} /></div>
            <div><span>{t('colors')}</span><b>{t('colorsVal')}</b></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title={t('timelineTitle')} />
        <ol className="timeline">
          {timeline.map((s, i) => (
            <li key={s.year} className={i === timeline.length - 1 ? 'now' : ''}>
              <span className="yr">{s.year}</span>
              <div>
                <h3>{b(s.title)}</h3>
                <p>{b(s.body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container">
        <SectionHead title={t('honoursTitle')} sub={t('honoursSub')} />
        <HonoursBlock />
      </section>
    </>
  )
}
