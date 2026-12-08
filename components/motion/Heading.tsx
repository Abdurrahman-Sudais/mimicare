'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Fragment } from 'react'
import { pop } from './Reveal'

type Part = string | { text: string; accent?: boolean }

/**
 * Display heading. The accent words get a hand-drawn arch line underneath,
 * drawn in as the heading comes into view. "\n" in a part forces a line break.
 */
export default function Heading({
  parts,
  as = 'h2',
  className = '',
  onMount = false,
  delay = 0,
  light = false,
}: {
  parts: Part[]
  as?: 'h1' | 'h2'
  className?: string
  onMount?: boolean
  delay?: number
  light?: boolean
}) {
  const reduce = useReducedMotion()
  const Tag = as === 'h1' ? motion.h1 : motion.h2
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  const lines = (t: string) =>
    t.split('\n').map((line, i, all) => (
      <Fragment key={i}>
        {line}
        {i < all.length - 1 && <br />}
      </Fragment>
    ))

  return (
    <Tag
      className={`display ${light ? '!text-oat' : ''} ${className}`}
      initial={reduce ? false : 'hidden'}
      {...trigger}
      variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { ...pop, delay } } }}
    >
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <Fragment key={i}>{lines(p)}</Fragment>
        ) : (
          <span key={i} className={`relative inline-block whitespace-nowrap ${light ? 'text-clay' : 'text-clay-700'}`}>
            {lines(p.text)}
            <svg
              aria-hidden
              viewBox="0 0 200 16"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-[0.14em] left-[2%] h-[0.22em] w-[96%] overflow-visible"
            >
              <motion.path
                d="M3 13 C 40 2, 160 2, 197 13"
                fill="none"
                stroke={light ? '#F3D27A' : '#F3D27A'}
                strokeWidth="5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 'max(3px, 0.07em)' }}
                variants={{
                  hidden: { pathLength: 0 },
                  show: { pathLength: 1, transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: delay + 0.35 } },
                }}
              />
            </svg>
          </span>
        ),
      )}
    </Tag>
  )
}
