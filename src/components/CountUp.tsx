import { useEffect, useState } from 'react'
import { useInView } from '../lib/useInView'

export default function CountUp({ to, pad = 0 }: { to: number; pad?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  const from = to > 1000 ? to - 40 : 0
  const [v, setV] = useState(from)
  useEffect(() => {
    if (!seen) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to)
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400)
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, from])
  return <span ref={ref}>{String(v).padStart(pad, '0')}</span>
}
