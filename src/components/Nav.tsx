import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'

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
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const name = lang === 'en' ? 'Pyramids FC' : 'بيراميدز'
  const langBtn = (
    <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
      {lang === 'en' ? 'عربي' : 'EN'}
    </button>
  )

  return (
    <>
    <header className={`nav ${scrolled || open ? 'solid' : ''}`}>
      <div className="container nav-row">
        <Link to="/" className="brand" aria-label={name}>
          <img src="./crest.png" alt="" width={40} height={40} />
          <span>{name}</span>
        </Link>
        <nav aria-label="Primary" className="links">
          {routes.map((r) => (
            <NavLink key={r.to} to={r.to} end>{t(r.key)}</NavLink>
          ))}
        </nav>
        <div className="nav-end">
          {langBtn}
          <Link to="/matches" className="btn btn-sky btn-sm hide-sm">{t('tickets')}</Link>
          <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t('close') : t('menu')}>
            <i /><i />
          </button>
        </div>
      </div>
    </header>
      {open && (
        <nav className="sheet" aria-label="Mobile">
          <div className="container">
            {routes.map((r, i) => (
              <NavLink key={r.to} to={r.to} end style={{ animationDelay: `${60 + i * 50}ms` }}>
                <small>0{i + 1}</small>
                <span className="display">{t(r.key)}</span>
              </NavLink>
            ))}
            <Link to="/matches" className="btn btn-sky" style={{ animationDelay: '340ms' }}>{t('tickets')}</Link>
          </div>
        </nav>
      )}
    </>
  )
}
