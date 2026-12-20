import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18n'

function Digit({ v }: { v: string }) {
  return (
    <b style={{ position: 'relative', overflow: 'hidden' }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={v} style={{ display: 'inline-block' }} initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {v}
        </motion.span>
      </AnimatePresence>
    </b>
  )
}

export default function Countdown({ to }: { to: string }) {
  const { t } = useI18n()
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(to).getTime() - now)
  const parts = [
    [Math.floor(diff / 864e5), t('days')],
    [Math.floor(diff / 36e5) % 24, t('hours')],
    [Math.floor(diff / 6e4) % 60, t('mins')],
    [Math.floor(diff / 1e3) % 60, t('secs')],
  ] as const
  return (
    <div className="countdown" role="timer">
      {parts.map(([v, l]) => (
        <div key={l}>
          <Digit v={String(v).padStart(2, '0')} />
          <span>{l}</span>
        </div>
      ))}
    </div>
  )
}
