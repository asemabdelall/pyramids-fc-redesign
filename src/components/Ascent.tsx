import { motion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { timeline } from '../data/club'
import { useI18n } from '../i18n/I18n'

export default function Ascent() {
  const { b } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (
    <div className="ascent" ref={ref}>
      <div className="spine"><motion.i style={{ scaleY: scrollYProgress }} /></div>
      {timeline.map((s, i) => (
        <motion.div
          className="step"
          key={s.year}
          initial={{ opacity: 0.15 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: '-35% 0px -35% 0px' }}
          transition={{ duration: 0.6 }}
        >
          <div className={`y display ${i === timeline.length - 1 ? 'sky' : ''}`}>{s.year}</div>
          <div className="c">
            <h3>{b(s.title)}</h3>
            <p>{b(s.body)}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
