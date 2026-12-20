import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import { upcoming } from './MatchCard'
import Peak from './Peak'

export const routes = [
  { to: '/', key: 'navHome' },
  { to: '/team', key: 'navTeam' },
  { to: '/matches', key: 'navMatches' },
  { to: '/news', key: 'navNews' },
  { to: '/club', key: 'navClub' },
] as const

const social = [
  ['Facebook', 'https://www.facebook.com/PyramidsFC'],
  ['Instagram', 'https://www.instagram.com/pyramidsfc/'],
  ['X', 'https://x.com/PyramidsFC'],
] as const

export default function Nav() {
  const { t, b, lang, setLang, locale } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const next = upcoming()[0]
  const nextDate = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date(next.date))
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Sliding indicator: sits under the active link, follows the pointer, returns on leave
  const linksRef = useRef<HTMLElement>(null)
  const [bar, setBar] = useState({ x: 0, w: 0, on: false })
  const place = useCallback((el: Element | null | undefined) => {
    const a = el as HTMLElement | null
    if (!a) return setBar((v) => ({ ...v, on: false }))
    setBar({ x: a.offsetLeft, w: a.offsetWidth, on: true })
  }, [])
  const toActive = useCallback(() => place(linksRef.current?.querySelector('a.active')), [place])
  useLayoutEffect(() => {
    toActive()
  }, [pathname, lang, toActive])
  useEffect(() => {
    window.addEventListener('resize', toActive)
    document.fonts?.ready.then(toActive)
    return () => window.removeEventListener('resize', toActive)
  }, [toActive])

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
        <nav aria-label="Primary" className="links" ref={linksRef} onMouseLeave={toActive}>
          {routes.map((r) => (
            <NavLink key={r.to} to={r.to} end onMouseEnter={(e) => place(e.currentTarget)} onFocus={(e) => place(e.currentTarget)} onBlur={toActive}>
              {t(r.key)}
            </NavLink>
          ))}
          <span className={`links-bar ${bar.on ? 'on' : ''}`} style={{ transform: `translateX(${bar.x}px)`, width: bar.w }} aria-hidden>
            <Peak />
          </span>
        </nav>
        <div className="nav-end">
          {langBtn}
          <Link to="/matches" className="btn btn-sky btn-sm hide-sm">{t('tickets')}</Link>
          <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t('close') : t('menu')}>
            <i /><i />
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div className="sheet" id="mobile-menu">
          <img className="sheet-crest" src="./crest.png" alt="" aria-hidden />
          <div className="container sheet-inner">
            <nav aria-label="Mobile" className="sheet-links">
              {routes.map((r, i) => (
                <NavLink key={r.to} to={r.to} end className="sheet-link" style={{ animationDelay: `${80 + i * 55}ms` }}>
                  <small>0{i + 1}</small>
                  <span className="lbl">{t(r.key)}</span>
                  <ArrowRight className="flip" />
                </NavLink>
              ))}
            </nav>

            <Link to="/matches" className="sheet-match" style={{ animationDelay: '380ms' }}>
              <span className="sm-crest"><img src="./crest.png" alt="" width={36} height={36} /></span>
              <span className="sm-txt">
                <small>{t('nextMatch')} · {b(next.comp)}</small>
                <b>{lang === 'en' ? 'Pyramids' : 'بيراميدز'} {t('vs')} {b(next.opp)}</b>
                <span>{nextDate}</span>
              </span>
              <ArrowRight className="flip" />
            </Link>

            <div className="sheet-foot" style={{ animationDelay: '440ms' }}>
              <Link to="/matches" className="btn btn-sky">{t('tickets')}</Link>
              <div className="sheet-row">
                <span>{t('follow')}</span>
                <div className="sheet-social">
                  {social.map(([n, u]) => (
                    <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
