import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import Peak from './Peak'

export const routes = [
  { to: '/', key: 'navHome' },
  { to: '/team', key: 'navTeam' },
  { to: '/matches', key: 'navMatches' },
  { to: '/news', key: 'navNews' },
  { to: '/club', key: 'navClub' },
] as const

export default function Nav() {
  const { t, lang, setLang } = useI18n()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  const langBtn = (
    <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
      {lang === 'en' ? 'العربية' : 'English'}
    </button>
  )
  return (
    <header className="nav">
      <div className="container">
        <Link to="/" className="brand">
          <img src="./crest.png" alt="" width={36} height={36} />
          {lang === 'en' ? 'Pyramids FC' : 'بيراميدز'}
        </Link>
        <nav aria-label="Primary">
          <ul className="links">
            {routes.map((r) => (
              <li key={r.to}>
                <NavLink to={r.to} end>
                  {({ isActive }) => <>{t(r.key)}{isActive && <Peak />}</>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-end">
          {langBtn}
          <Link to="/matches" className="btn btn-primary btn-sm">{t('tickets')}</Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t('close') : t('menu')}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="sheet enter" aria-label="Mobile">
          {routes.map((r) => (
            <NavLink key={r.to} to={r.to} end>{t(r.key)}</NavLink>
          ))}
          <Link to="/matches" className="btn btn-primary">{t('tickets')}</Link>
        </nav>
      )}
    </header>
  )
}
