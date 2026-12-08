'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BadgeCheck, Clock } from 'lucide-react'
import Fill from '../Fill'
import { pop } from '../motion/Reveal'
import { site } from '@/lib/site'

type Win = { src: string; alt: string; position: string; w: string; h: string; delay: number; drift: [string, string] }

const windows: Win[] = [
  { src: '/images/hero-small.jpg', alt: 'A boy kneeling on the floor, sorting through a big pile of LEGO bricks', position: '80% 50%', w: 'w-[29%]', h: 'h-[78%]', delay: 0.35, drift: ['6%', '-6%'] },
  { src: '/images/hero-big.jpg', alt: 'A girl in a checked shirt laughing with an adult as they bake together at the kitchen table', position: '76% 40%', w: 'w-[38%]', h: 'h-full', delay: 0.2, drift: ['0%', '0%'] },
  { src: '/images/g-woods-walk.jpg', alt: 'Two children in helmets riding scooters along a sunny woodland path', position: '50% 62%', w: 'w-[29%]', h: 'h-[64%]', delay: 0.5, drift: ['10%', '-4%'] },
]

/** Three arched windows standing on one line, like a row of doorways, with stickers pressed on. */
export default function HeroWindows() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y0 = useTransform(scrollYProgress, [0, 1], windows[0].drift)
  const y2 = useTransform(scrollYProgress, [0, 1], windows[2].drift)
  const ys = [y0, undefined, y2]

  return (
    <>
    <div ref={ref} className="relative mx-auto mt-14 aspect-[16/10] w-full max-w-[1000px] sm:mt-16 sm:aspect-[16/8]">
      {/* butter sun, rising behind the middle window */}
      <motion.span
        aria-hidden
        className="absolute left-[37%] top-[-6%] aspect-square w-[26%] rounded-full bg-butter"
        initial={reduce ? false : { scale: 0.4, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ ...pop, delay: 0.1 }}
      />

      <div className="absolute inset-0 flex items-end justify-center gap-[2.5%]">
        {windows.map((w, i) => (
          <motion.div
            key={w.src}
            className={`relative ${w.w} ${w.h} overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-mist-100 sm:rounded-b-[28px]`}
            style={reduce || !ys[i] ? undefined : { y: ys[i] }}
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)' }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: w.delay }}
          >
            <Image src={w.src} alt={w.alt} fill priority sizes="(min-width:1024px) 380px, 40vw" className="object-cover" style={{ objectPosition: w.position }} />
          </motion.div>
        ))}
      </div>

      {/* Stickers */}
      <motion.p
        className="sticker absolute left-[4%] top-[18%] hidden -rotate-6 sm:inline-flex"
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ ...pop, delay: 1.1 }}
      >
        <BadgeCheck className="h-4 w-4 text-clay-700" /> Ofsted registered
      </motion.p>
      <motion.p
        className="sticker absolute right-[4%] top-[26%] hidden rotate-6 bg-plum !text-oat sm:inline-flex"
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: 20 }}
        animate={{ opacity: 1, scale: 1, rotate: 6 }}
        transition={{ ...pop, delay: 1.25 }}
      >
        Ages <Fill>{site.agesShort}</Fill>
      </motion.p>
      <div className="absolute inset-x-0 -bottom-5 hidden justify-center sm:flex">
      <motion.p
        className="sticker bg-butter"
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...pop, delay: 1.4 }}
      >
        <Clock className="h-4 w-4" /> {site.hoursShort}
      </motion.p>
      </div>
    </div>
    {/* On phones the stickers sit in a row under the windows */}
    <div className="mt-6 flex flex-wrap justify-center gap-2 sm:hidden">
      <span className="sticker -rotate-3 !px-3 !py-2 text-[13px]"><BadgeCheck className="h-4 w-4 text-clay-700" /> Ofsted registered</span>
      <span className="sticker rotate-2 bg-plum !px-3 !py-2 text-[13px] !text-oat">Ages <Fill>{site.agesShort}</Fill></span>
      <span className="sticker -rotate-1 bg-butter !px-3 !py-2 text-[13px]"><Clock className="h-4 w-4" /> {site.hoursShort}</span>
    </div>
    </>
  )
}
