import { honours } from '../data/club'
import { useI18n } from '../i18n/I18n'
import CountUp from './CountUp'
import Reveal from './Reveal'

export default function HonoursBlock() {
  const { t, b } = useI18n()
  const major = honours.filter((h) => h.win).length
  return (
    <div className="cabinet">
      <Reveal className="cabinet-lead">
        <img className="cabinet-crest" src="./crest.png" alt="" width={240} height={240} />
        <div className="big display"><CountUp to={major} pad={2} /></div>
        <h3>{t('statMajor')}</h3>
        <p>{t('in2025Sub')}</p>
      </Reveal>
      <ol className="trophies">
        {honours.map((h, i) => (
          <Reveal as="li" key={h.title.en} delay={i * 70} className={`trophy ${h.win ? 'win' : 'ru'}`}>
            <span className="yr display">{h.year}</span>
            <div className="tt">
              <h4>{b(h.title)}</h4>
              <p>{b(h.detail)}</p>
            </div>
            <span className="status">{h.win ? t('winner') : t('runnerUp')}</span>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
