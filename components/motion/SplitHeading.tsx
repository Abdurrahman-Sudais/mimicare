'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ease } from './Reveal'

type Part = string | { text: string; accent?: boolean }

type Props = {
  parts: Part[]
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  delay?: number
  /** animate on mount (hero) instead of on scroll */
  onMount?: boolean
}

/**
 * Headline that rises in word by word from behind a mask.
 * Use `{ text, accent: true }` for the italic, coloured accent words.
 * A "\n" inside a part forces a line break.
 */
export default function SplitHeading({ parts, className = '', as = 'h2', delay = 0, onMount = false }: Props) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words: { w: string; accent: boolean; br: boolean }[] = []
  for (const p of parts) {
    const text = typeof p === 'string' ? p : p.text
    const accent = typeof p === 'string' ? false : !!p.accent
    text.split(/(\n)/).forEach((chunk) => {
      if (chunk === '\n') words.push({ w: '', accent, br: true })
      else chunk.split(' ').filter(Boolean).forEach((w) => words.push({ w, accent, br: false }))
    })
  }
  const label = words.map((w) => (w.br ? ' ' : w.w)).join(' ').replace(/\s+/g, ' ')
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag
      className={className}
      aria-label={label}
      initial={reduce ? false : 'hidden'}
      {...trigger}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {words.map((w, i) =>
        w.br ? (
          <br key={i} />
        ) : (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${w.accent ? 'accent' : ''}`}
              variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 1, ease } } }}
            >
              {w.w}
              {' '}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  )
}
