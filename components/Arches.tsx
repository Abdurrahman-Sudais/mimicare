'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform, type TargetAndTransition } from 'framer-motion'
import { useRef } from 'react'
import { ease } from './motion/Reveal'

type Photo = { src: string; alt: string; position?: string }

/**
 * Photos framed by the logo's two arches, on the exact mark geometry
 * (160 × 120 box, so aspect-ratio 4 / 3):
 *   big arch   left 0    top 0       width 65%  height 100%
 *   small arch left 50%  top 33.33%  width 50%  height 66.67%
 * The small arch sits behind the big one (they overlap by one stroke, 15%),
 * and a 1.5% oat ring around the big arch keeps the two apart.
 *
 * variant "hero": both arches hold photos, animates on load, with a butter sun and parallax.
 * variant "feature": the big arch holds the photo and the small arch is solid clay, as in the mark.
 */
export default function Arches({
  big,
  small,
  variant = 'hero',
  className = '',
  priority = false,
}: {
  big: Photo
  small?: Photo
  variant?: 'hero' | 'feature'
  className?: string
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bigY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const smallY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const sunY = useTransform(scrollYProgress, [0, 1], [30, -60])

  const hero = variant === 'hero'
  const d = reduce ? 0 : 1
  // Hero animates as the page loads; the feature version when it scrolls into view.
  const trigger = (to: TargetAndTransition) =>
    hero ? { animate: to } : { whileInView: to, viewport: { once: true, margin: '0px 0px -15% 0px' } }

  return (
    <div ref={ref} className={`relative aspect-[4/3] w-full [container-type:inline-size] ${className}`}>
      {/* Small arch, behind */}
      <motion.div
        className={`absolute left-1/2 top-[33.333%] h-[66.667%] w-1/2 overflow-hidden rounded-t-full ${hero ? 'bg-clay-100' : 'bg-clay'}`}
        initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
        {...trigger({ clipPath: 'inset(0% 0 0 0)' })}
        transition={{ duration: 1.2 * d, ease, delay: (hero ? 0.7 : 0.35) * d }}
      >
        {small && (
          <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={reduce ? undefined : { y: smallY }}>
            <Image
              src={small.src}
              alt={small.alt}
              fill
              priority={priority}
              sizes="(min-width:1024px) 320px, 50vw"
              className="object-cover"
              style={{ objectPosition: small.position ?? '70% 40%' }}
            />
          </motion.div>
        )}
      </motion.div>

      {/* Big arch, in front, with the oat ring */}
      <div className="absolute left-0 top-0 h-full w-[65%] rounded-t-full" style={{ boxShadow: '0 0 0 1.5cqw #F8F2E9' }}>
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-t-full bg-mist"
          initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
          {...trigger({ clipPath: 'inset(0% 0 0 0)' })}
          transition={{ duration: 1.3 * d, ease, delay: (hero ? 0.25 : 0) * d }}
        >
          <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={reduce ? undefined : { y: bigY }}>
            <Image
              src={big.src}
              alt={big.alt}
              fill
              priority={priority}
              sizes="(min-width:1024px) 420px, 65vw"
              className="object-cover"
              style={{ objectPosition: big.position ?? '50% 40%' }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Butter sun (hero only) */}
      {hero && (
        <motion.div className="absolute left-[80%] top-[2%] w-[16%]" style={reduce ? undefined : { y: sunY }} aria-hidden>
          <motion.div
            className="aspect-square w-full rounded-full bg-butter"
            initial={reduce ? false : { scale: 0 }}
            animate={reduce ? { scale: 1 } : { scale: 1, y: [0, -8, 0] }}
            transition={{
              scale: { type: 'spring', stiffness: 120, damping: 14, delay: 1.3 * d },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.4 },
            }}
          />
        </motion.div>
      )}
    </div>
  )
}
