import { motion } from 'framer-motion'
import { news } from '../data/club'
import { useI18n } from '../i18n/I18n'
import { MiniPeaks } from './Peaks'

const layout = ['big', 'wide', '', '']

export default function NewsBento() {
  const { b, lang } = useI18n()
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <div className="bento">
      {news.map((n, i) => (
        <motion.a
          href="#"
          onClick={(e) => e.preventDefault()}
          key={i}
          className={`story ${n.tone} ${layout[i] ?? ''}`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <MiniPeaks className="bg-peaks" color={n.tone === 'gold' ? '#3d2f12' : '#173158'} />
          <div className="row-between">
            <span className="mono sky">{b(n.tag)}</span>
            <span className="mono muted">{fmt.format(new Date(n.date))}</span>
          </div>
          <h3>{b(n.title)}</h3>
          <span className="go" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </span>
        </motion.a>
      ))}
    </div>
  )
}
