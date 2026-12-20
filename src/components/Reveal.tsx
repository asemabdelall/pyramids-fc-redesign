import { motion, useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/** Masked line-by-line headline reveal. */
export function SplitLines({ lines, className, delay = 0, as: Tag = 'h2' }: { lines: ReactNode[]; className?: string; delay?: number; as?: 'h1' | 'h2' | 'div' }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <Tag className={className}>
      <div ref={ref}>
        {lines.map((l, i) => (
          <span className="reveal-line" key={i}>
            <motion.span
              style={{ display: 'block' }}
              initial={{ y: '110%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 1.1, ease, delay: delay + i * 0.08 }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </div>
    </Tag>
  )
}

export function FadeUp({ children, delay = 0, className, y = 40 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}
