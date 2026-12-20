import { SplitLines } from './Reveal'
import Peaks from './Peaks'
import { motion } from 'framer-motion'

export default function PageHero({ title, sub, idx }: { title: string; sub: string; idx: string }) {
  return (
    <header className="phero wrap">
      <Peaks className="peaks" />
      <span className="mono sky">({idx})</span>
      <SplitLines as="h1" className="display" lines={[title]} />
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>{sub}</motion.p>
    </header>
  )
}
