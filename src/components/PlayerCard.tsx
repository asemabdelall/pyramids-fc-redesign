import { motion } from 'framer-motion'
import type { squad } from '../data/club'
import { useI18n } from '../i18n/I18n'

type P = (typeof squad)[number]

function Jersey() {
  return (
    <svg className="silhouette" viewBox="0 0 300 300" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <defs>
        <linearGradient id="jg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24477a" />
          <stop offset="1" stopColor="#0a1526" />
        </linearGradient>
      </defs>
      <path d="M95 60 L125 45 Q150 62 175 45 L205 60 L250 100 L225 135 L205 120 L205 300 L95 300 L95 120 L75 135 L50 100 Z" fill="url(#jg)" stroke="#7ca4d8" strokeOpacity=".35" />
      <path d="M125 45 Q150 62 175 45" fill="none" stroke="#7ca4d8" strokeWidth="3" />
      <path d="M115 170 L135 140 L142 150 L150 128 L158 150 L165 140 L185 170Z" fill="#7ca4d8" opacity=".6" />
    </svg>
  )
}

export default function PlayerCard({ p, i }: { p: P; i: number }) {
  const { b, t } = useI18n()
  const name = b(p.name)
  const [first, ...rest] = name.split(' ')
  return (
    <motion.article
      className="player"
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      data-cursor
    >
      <span className="init display" aria-hidden>{name.split(' ').slice(-1)[0][0]}</span>
      <Jersey />
      <div className="top">
        <span className="mono pos">{t(p.pos)}</span>
        <span title={p.nat} style={{ fontSize: 22 }}>{p.flag}</span>
      </div>
      <div className="name">
        {first}
        <br />
        {rest.join(' ')}
        <small className="mono">{p.nat}</small>
      </div>
    </motion.article>
  )
}
