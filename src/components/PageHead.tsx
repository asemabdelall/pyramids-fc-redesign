import { credit } from '../data/photos'

export default function PageHead({ idx, title, sub, img }: { idx: string; title: string; sub: string; img?: string }) {
  const c = img ? credit(img) : undefined
  return (
    <header className={`page-head ${img ? 'has-img' : ''}`}>
      {img && <img className="ph-bg duo" src={`./photos/${img}.jpg`} alt="" />}
      <div className="container">
        <span className="eyebrow">({idx})</span>
        <h1 className="display mask"><span>{title}</span></h1>
        <p>{sub}</p>
      </div>
      {c && <a className="photo-credit" href={c.page} target="_blank" rel="noreferrer"><bdi>{c.author}</bdi>, {c.license}</a>}
    </header>
  )
}
