import { ArrowUpRight } from 'lucide-react'
import { news } from '../data/club'
import { useI18n } from '../i18n/I18n'

export default function NewsList() {
  const { b, locale } = useI18n()
  const fmt = (d: string) =>
    d.length === 4 ? d : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d))
  return (
    <div className="news">
      {news.map((n) => (
        <a key={n.url} className="story" href={n.url} target="_blank" rel="noreferrer">
          <time dateTime={n.date}>{fmt(n.date)}</time>
          <div>
            <div className="cat">{b(n.cat)}</div>
            <h3>{b(n.title)}</h3>
          </div>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  )
}
