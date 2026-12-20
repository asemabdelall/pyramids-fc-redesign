import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { Arrow } from './Icons'

export const routes = [
  { to: '/', key: 'navHome' },
  { to: '/team', key: 'navTeam' },
  { to: '/matches', key: 'navMatches' },
  { to: '/news', key: 'navNews' },
  { to: '/club', key: 'navClub' },
] as const

export default function Nav() {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [loc.pathname])

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="brand" aria-label="Pyramids FC home">
          <img src="./crest.png" alt="Pyramids FC crest" width={44} height={44} />
          <span>PYRAMIDS FC</span>
        </Link>
        <nav aria-label="Primary">
          <ul>
            {routes.map((r) => (
              <li key={r.to}>
                <NavLink to={r.to} end className={({ isActive }) => (isActive ? 'active' : '')}>
                  {t(r.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="right">
          <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <Link to="/matches" className="btn" data-cursor>
            {t('tickets')} <Arrow />
          </Link>
          <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label={t('menu')} aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            {routes.map((r, i) => (
              <motion.div key={r.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7 }}>
                <Link to={r.to} className="display">
                  {t(r.key)}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
