import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import AltitudeMeter from './components/AltitudeMeter'
import Home from './pages/Home'
import Team from './pages/Team'
import Matches from './pages/Matches'
import News from './pages/News'
import Club from './pages/Club'
import NotFound from './pages/NotFound'

let lenis: Lenis | null = null

export default function App() {
  const [ready, setReady] = useState(() => sessionStorage.getItem('seen') === '1')
  const loc = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.1 })
    let id = 0
    const raf = (t: number) => { lenis?.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null }
  }, [])

  useEffect(() => {
    if (loc.hash) return
    lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
  }, [loc.pathname, loc.hash])

  return (
    <>
      {!ready && <Preloader onDone={() => { sessionStorage.setItem('seen', '1'); setReady(true) }} />}
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      <AltitudeMeter />
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <Routes location={loc}>
            <Route path="/" element={<Home ready={ready} />} />
            <Route path="/team" element={<Team />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/news" element={<News />} />
            <Route path="/club" element={<Club />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </motion.main>
      </AnimatePresence>
    </>
  )
}
