import { useEffect, useRef, useState } from 'react'

/*
 * Scroll reveal that cannot skip content.
 * IntersectionObserver misses elements that are jumped past (fast scroll, scrollbar drag, anchor jumps),
 * which would leave them hidden. Instead one shared scroll listener reveals every pending element
 * whose top has crossed the lower edge of the viewport, including anything already above it.
 */
const pending = new Map<Element, () => void>()
let raf = 0

function check() {
  raf = 0
  const edge = window.innerHeight * 0.92
  pending.forEach((reveal, el) => {
    if (el.getBoundingClientRect().top < edge) {
      pending.delete(el)
      reveal()
    }
  })
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(check)
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
}

export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    pending.set(el, () => setSeen(true))
    schedule()
    return () => {
      pending.delete(el)
    }
  }, [])
  return [ref, seen] as const
}
