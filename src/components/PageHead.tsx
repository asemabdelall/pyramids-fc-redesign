export default function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="page-head container enter">
      <h1>{title}</h1>
      <p>{sub}</p>
    </header>
  )
}
