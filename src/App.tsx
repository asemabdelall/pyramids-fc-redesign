import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Team from './pages/Team'
import Matches from './pages/Matches'
import News from './pages/News'
import Club from './pages/Club'
import NotFound from './pages/NotFound'

export default function App() {
  const { pathname } = useLocation()
  // New page always starts at the top; no exit animation, so content is never left hidden
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <Nav />
      <main key={pathname} className="enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/news" element={<News />} />
          <Route path="/club" element={<Club />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
