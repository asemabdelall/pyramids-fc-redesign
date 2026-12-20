import { honours } from '../data/club'
import { useI18n } from '../i18n/I18n'
import Peak from './Peak'

/** One slow band of the 2025 titles. Duplicated once so the loop is seamless; the copy is hidden from screen readers. */
export default function Marquee() {
  const { b, t } = useI18n()
  const items = [t('heroA') + ' ' + t('heroB'), ...honours.filter((h) => h.year === '2025').map((h) => b(h.title))]
  const row = (hidden: boolean) => (
    <div className="mq-row" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((s, i) => (
        <span key={i}>{s}<Peak className="mq-peak" /></span>
      ))}
    </div>
  )
  return (
    <div className="marquee">
      <div className="mq-track">{row(false)}{row(true)}</div>
    </div>
  )
}
