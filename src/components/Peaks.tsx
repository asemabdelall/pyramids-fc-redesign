import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import type React from 'react'

// The three peaks of the crest, turned into a layered parallax range.
const LAYERS = [
  { d: 'M0 420 L180 250 L300 330 L470 170 L640 320 L760 240 L940 360 L1100 210 L1260 320 L1440 230 L1440 600 L0 600Z', fill: '#0d1f3a', speed: 40 },
  { d: 'M0 470 L240 300 L380 390 L560 230 L720 120 L880 260 L1020 200 L1200 350 L1440 290 L1440 600 L0 600Z', fill: '#13294b', speed: 90 },
]
// hero massif (crest geometry: left peak, tall center peak, right peak)
const MASSIF = 'M120 600 L470 250 L560 330 L720 70 L880 330 L970 250 L1320 600Z'
const SNOW = [
  'M470 250 L520 300 L500 312 L470 290 L446 274Z',
  'M720 70 L790 184 L752 168 L720 200 L690 166 L650 184Z',
  'M970 250 L994 274 L970 290 L940 312 L920 300Z',
]

function Layer({ d, fill, y }: { d: string; fill: string; y: MotionValue<number> }) {
  return <motion.path d={d} fill={fill} style={{ y }} />
}

export default function Peaks({ className, intro = false }: { className?: string; intro?: boolean }) {
  const ref = useRef<SVGSVGElement>(null)
  const { scrollYProgress } = useScroll({ target: ref as unknown as React.RefObject<HTMLElement>, offset: ['start end', 'end start'] })
  const y0 = useTransform(scrollYProgress, [0, 1], [0, LAYERS[0].speed])
  const y1 = useTransform(scrollYProgress, [0, 1], [0, LAYERS[1].speed])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 160])

  return (
    <svg ref={ref} className={className} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="massif" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24477a" />
          <stop offset="1" stopColor="#050b16" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stopColor="#050b16" stopOpacity="0" />
          <stop offset="1" stopColor="#050b16" />
        </linearGradient>
      </defs>
      <Layer d={LAYERS[0].d} fill={LAYERS[0].fill} y={y0} />
      <Layer d={LAYERS[1].d} fill={LAYERS[1].fill} y={y1} />
      <motion.g style={{ y: y2 }}>
        <motion.g
          initial={intro ? { y: 260 } : false}
          animate={{ y: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <path d={MASSIF} fill="url(#massif)" />
          <path d={MASSIF} fill="none" stroke="#7ca4d8" strokeWidth="1.5" pathLength={1} className={intro ? 'draw' : undefined} />
          {SNOW.map((s, i) => (
            <motion.path
              key={i}
              d={s}
              fill="#f4f7fb"
              initial={intro ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 + i * 0.1 }}
            />
          ))}
        </motion.g>
      </motion.g>
      <rect width="1440" height="600" fill="url(#fade)" />
    </svg>
  )
}

/** Static mini range used as card backgrounds. */
export function MiniPeaks({ className, color = '#24477a' }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <path d="M0 200 L110 90 L150 125 L210 30 L270 125 L310 90 L400 180 L400 200Z" fill={color} />
      <path d="M210 30 L236 72 L222 66 L210 78 L198 66 L184 72Z" fill="#f4f7fb" opacity=".8" />
    </svg>
  )
}
