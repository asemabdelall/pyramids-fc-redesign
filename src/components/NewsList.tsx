import { ArrowUpRight } from 'lucide-react'
import { news } from '../data/club'
import { useI18n } from '../i18n/I18n'
import Reveal from './Reveal'

export default function NewsList() {
  const { b, t, locale } = useI18n()
  const fmt = (d: string) =>
    d.length === 4 ? d : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d))
  return (
    <div className="news">
      {news.map((n, i) => (
        <Reveal key={n.url} delay={i * 90}>
          <a className={`story ${i === 0 ? 'lead' : ''}`} href={n.url} target="_blank" rel="noreferrer">
            <div className="story-top">
              <span className="cat">{b(n.cat)}</span>
              <time dateTime={n.date}>{fmt(n.date)}</time>
            </div>
            <span className="num display" aria-hidden>0{i + 1}</span>
            <h3>{b(n.title)}</h3>
            <span className="more">{t('readOn')} <ArrowUpRight /></span>
          </a>
        </Reveal>
      ))}
    </div>
  )
}
