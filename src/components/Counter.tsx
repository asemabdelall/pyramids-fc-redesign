import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function Counter({ to, from = 0, duration = 2 }: { to: number; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(from)
  useEffect(() => {
    if (!inView) return
    const start = to > 1000 ? to - 40 : from
    const c = animate(start, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, from, duration])
  return <span ref={ref}>{v}</span>
}
