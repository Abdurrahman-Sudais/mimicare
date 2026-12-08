'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

/** A statement whose words "ink in" as it scrolls through the viewport. */
export default function ScrollText({ text, accentWords = [], className = '' }: { text: string; accentWords?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        const clean = w.replace(/[^\p{L}’']/gu, '').toLowerCase()
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} accent={accentWords.includes(clean)}>
            {w}
          </Word>
        )
      })}
    </p>
  )
}

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <span aria-hidden className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={accent ? 'accent' : ''}>
        {children}
      </motion.span>
    </span>
  )
}
