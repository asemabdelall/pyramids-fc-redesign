import { Star } from './Icons'

export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden>
      <div className="row">
        {row.map((t, i) => (
          <span className="item display" key={i}>
            <span className={i % 2 ? 'outline' : ''}>{t}</span>
            <Star />
          </span>
        ))}
      </div>
    </div>
  )
}
