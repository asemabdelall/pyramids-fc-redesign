import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18n'

export default function Countdown({ to }: { to: string }) {
  const { t } = useI18n()
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const ms = Math.max(0, new Date(to).getTime() - now)
  const parts = [
    [Math.floor(ms / 864e5), t('days')],
    [Math.floor(ms / 36e5) % 24, t('hours')],
    [Math.floor(ms / 6e4) % 60, t('mins')],
    [Math.floor(ms / 1e3) % 60, t('secs')],
  ] as const
  return (
    <div className="countdown" role="timer" aria-label={t('nextMatch')}>
      {parts.map(([v, l]) => (
        <div key={l}>
          <b>{String(v).padStart(2, '0')}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  )
}
