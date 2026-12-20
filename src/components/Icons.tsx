export const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg className="arr" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const Star = () => (
  <svg className="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
  </svg>
)
export const Cup = () => (
  <svg className="cup" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
    <path d="M20 8h24v14a12 12 0 0 1-24 0V8zM20 14H10a8 8 0 0 0 10 10M44 14h10a8 8 0 0 1-10 10M32 34v10M22 56h20l-3-12H25z" strokeLinejoin="round" />
  </svg>
)
