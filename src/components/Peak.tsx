/** The three peaks of the crest: the site's one recurring mark. */
export default function Peak({ className = 'peak' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 12" fill="currentColor" aria-hidden>
      <path d="M0 12 5 5l2 2.5L10 0l3 7.5L15 5l5 7Z" />
    </svg>
  )
}
