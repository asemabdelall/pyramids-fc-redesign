import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { photoCredits } from '../data/photos'
import { routes } from './Nav'

export default function Footer() {
  const { t, lang } = useI18n()
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div className="f-brand">
            <img src="./crest.png" alt="" width={64} height={64} />
            <p>{t('storyLede')}</p>
          </div>
          <div>
            <h4>{t('explore')}</h4>
            <ul>{routes.map((r) => <li key={r.to}><Link to={r.to}>{t(r.key)}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{t('follow')}</h4>
            <ul>
              {[
                ['Facebook', 'https://www.facebook.com/PyramidsFC'],
                ['Instagram', 'https://www.instagram.com/pyramidsfc/'],
                ['X', 'https://x.com/PyramidsFC'],
              ].map(([n, u]) => (
                <li key={n}><a href={u} target="_blank" rel="noreferrer">{n} <ArrowUpRight /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t('visit')}</h4>
            <ul>
              <li>{t('stadiumName')}</li>
              <li>{t('cairo')}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wordmark display" aria-hidden>{lang === 'en' ? 'Pyramids' : 'بيراميدز'}</div>
      <div className="container legal">
        <p>{t('disclaimer')}</p>
        <p>
          {t('photoCredits')}:{' '}
          {photoCredits.map((c, i) => (
            <span key={c.key}>
              {i > 0 && ' · '}
              <a href={c.page} target="_blank" rel="noreferrer">{c.label}</a> — <bdi>{c.author}</bdi>, {c.license}
            </span>
          ))}
          , Wikimedia Commons
        </p>
      </div>
    </footer>
  )
}
