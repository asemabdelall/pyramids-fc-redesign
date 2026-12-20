import { useI18n } from '../i18n/I18n'
import PageHero from '../components/PageHero'
import Ascent from '../components/Ascent'
import SectionHead from '../components/SectionHead'
import Manifesto from '../components/Manifesto'
import { FadeUp } from '../components/Reveal'

export default function Club() {
  const { t, lang } = useI18n()
  return (
    <>
      <PageHero idx="CLUB" title={t('navClub')} sub={t('pageClubSub')} />
      <section className="wrap section" style={{ paddingTop: 40 }}>
        <Manifesto key={lang} text={t('manifesto')} />
      </section>
      <section className="wrap">
        <div className="facts">
          <FadeUp className="fact"><span className="mono muted">{t('coach')}</span><b>{lang === 'en' ? 'Krunoslav Jurčić' : 'كرونوسلاف يورتشيتش'}</b></FadeUp>
          <FadeUp className="fact" delay={0.08}><span className="mono muted">{t('stadium')}</span><b>{lang === 'en' ? '30 June Stadium, Cairo' : 'استاد 30 يونيو، القاهرة'}</b></FadeUp>
          <FadeUp className="fact" delay={0.16}>
            <span className="mono muted">{t('colors')}</span>
            <b>{t('colorsVal')}</b>
            <div className="swatches"><i style={{ background: '#1a365c' }} /><i style={{ background: '#7ca4d8' }} /><i style={{ background: '#f4f7fb' }} /></div>
          </FadeUp>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead idx="ASCENT" title={t('storyTitle')} sub={t('storySub')} />
        <Ascent />
      </section>
    </>
  )
}
