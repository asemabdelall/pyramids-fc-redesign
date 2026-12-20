import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { photoCredits } from '../data/photos'
import { routes } from './Nav'

export default function Footer() {
  const { t, lang } = useI18n()
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div>
            <Link to="/" className="brand">
              <img src="./crest.png" alt="" width={36} height={36} />
              {lang === 'en' ? 'Pyramids FC' : 'بيراميدز'}
            </Link>
            <p className="sec" style={{ marginTop: 16, maxWidth: '36ch' }}>{t('storyLede')}</p>
          </div>
          <div>
            <h4>{t('explore')}</h4>
            <ul>{routes.map((r) => <li key={r.to}><Link to={r.to}>{t(r.key)}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{t('follow')}</h4>
            <ul>
              <li><a href="https://www.facebook.com/PyramidsFC" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://www.instagram.com/pyramidsfc/" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://x.com/PyramidsFC" target="_blank" rel="noreferrer">X</a></li>
            </ul>
          </div>
          <div>
            <h4>{t('visit')}</h4>
            <ul>
              <li className="sec">{t('stadiumName')}</li>
              <li className="sec">{t('cairo')}</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>{t('disclaimer')}</span>
          <span>
            {t('photoCredits')}:{' '}
            {photoCredits.map((c, i) => (
              <span key={c.key}>
                {i > 0 && ' · '}
                <a href={c.page} target="_blank" rel="noreferrer">{c.label}</a> — <bdi>{c.author}</bdi>, {c.license}
              </span>
            ))}
            , Wikimedia Commons
          </span>
        </div>
      </div>
    </footer>
  )
}
