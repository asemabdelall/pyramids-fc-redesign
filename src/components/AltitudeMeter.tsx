import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useState } from 'react'

/** Page scroll reimagined as a climb: 0m at the top, the summit at the bottom. */
export default function AltitudeMeter() {
  const { scrollYProgress } = useScroll()
  const h = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [alt, setAlt] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setAlt(Math.round(v * 2025)))
  return (
    <div className="alt" aria-hidden>
      <div className="ticks">
        <span>2025</span>
        <span>—</span>
        <span>—</span>
        <span>—</span>
        <span>0</span>
      </div>
      <div className="track">
        <motion.div className="fill" style={{ scaleY: h, height: '100%', transformOrigin: 'bottom' }} />
      </div>
      <span className="readout">ALT {String(alt).padStart(4, '0')}M</span>
    </div>
  )
}
