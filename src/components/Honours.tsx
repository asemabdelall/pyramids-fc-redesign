import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { honours } from '../data/club'
import { useI18n } from '../i18n/I18n'
import { Cup } from './Icons'

/** Vertical scroll drives a horizontal trophy rail (pinned section). */
export default function Honours() {
  const { t, b, lang } = useI18n()
  const sec = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const calc = () => rail.current && setDist(Math.max(0, rail.current.scrollWidth - window.innerWidth))
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [lang])
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end end'] })
  const dir = lang === 'ar' ? 1 : -1
  const x = useTransform(scrollYProgress, [0, 1], [0, dir * dist])
  return (
    <section ref={sec} className="hpin" style={{ height: `calc(100svh + ${dist}px)` }} aria-label={t('honoursTitle')}>
      <div className="sticky">
        <motion.div ref={rail} className="rail" style={{ x }}>
          <div className="intro">
            <span className="mono sky">(02)</span>
            <h2 className="display">{t('honoursTitle')}</h2>
            <p className="muted" style={{ fontSize: 18, maxWidth: '28ch' }}>{t('honoursSub')}</p>
          </div>
          {honours.map((h, i) => (
            <motion.article
              key={i}
              className={`trophy ${h.tier}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Cup />
              <span className="mono muted">{String(i + 1).padStart(2, '0')} / {String(honours.length).padStart(2, '0')}</span>
              <div>
                <div className="yr display">{h.year}</div>
                <div className="t">{b(h.title)}</div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <div className="bar"><motion.i style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  )
}
