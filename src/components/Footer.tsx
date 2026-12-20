import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { routes } from './Nav'

export default function Footer() {
  const { t, lang } = useI18n()
  const social = ['Facebook', 'Instagram', 'X', 'YouTube', 'TikTok']
  return (
    <footer className="footer wrap">
      <div className="cols">
        <div>
          <img src="./crest.png" alt="Pyramids FC" width={88} height={88} />
          <p className="muted" style={{ marginTop: 20, maxWidth: '36ch' }}>{t('heroSub')}</p>
        </div>
        <div>
          <h4 className="mono">{lang === 'en' ? 'Explore' : 'استكشف'}</h4>
          <ul>{routes.map((r) => <li key={r.to}><Link to={r.to}>{t(r.key)}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mono">{lang === 'en' ? 'Follow' : 'تابعنا'}</h4>
          <ul>{social.map((s) => <li key={s}><a href="#" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="mono">{lang === 'en' ? 'Visit' : 'زورنا'}</h4>
          <ul>
            <li className="muted">{lang === 'en' ? '30 June Stadium' : 'استاد 30 يونيو'}</li>
            <li className="muted">{lang === 'en' ? 'Cairo, Egypt' : 'القاهرة، مصر'}</li>
          </ul>
        </div>
      </div>
      <div className="giant display" aria-hidden>{lang === 'en' ? 'PYRAMIDS' : 'بيراميدز'}</div>
      <div className="legal">
        <span>© {new Date().getFullYear()} · Concept by a designer, for the portfolio.</span>
        <span>{t('disclaimer')}</span>
      </div>
    </footer>
  )
}
