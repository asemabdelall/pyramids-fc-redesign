import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.12, 1])
  return <motion.span style={{ opacity: o }}>{w} </motion.span>
}

/** Words light up one by one as you scroll. */
export default function Manifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} style={{ fontSize: 'clamp(30px, 4.4vw, 76px)', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.02em', maxWidth: '22ch' }}>
      {words.map((w, i) => (
        <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}
