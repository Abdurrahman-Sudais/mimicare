'use client'

import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ease } from './motion/Reveal'
import { getLenis } from './motion/SmoothScroll'

type Item = { src: string; alt: string; tag: string; w: number; h: number }

// A few photos take the arch shape from the logo; the rest are soft rectangles.
const shapes = ['rounded-[28px]', 'rounded-t-[999px] rounded-b-[28px]', 'rounded-[28px]', 'rounded-[28px]', 'rounded-t-[999px] rounded-b-[28px]']

export default function GalleryGrid({ items }: { items: Item[] }) {
  const tags = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.tag)))], [items])
  const [tag, setTag] = useState('All')
  const [active, setActive] = useState<number | null>(null)
  const shown = items.filter((i) => tag === 'All' || i.tag === tag)

  const close = useCallback(() => setActive(null), [])
  const step = useCallback((d: number) => setActive((a) => (a === null ? a : (a + d + shown.length) % shown.length)), [shown.length])

  useEffect(() => {
    const lenis = getLenis()
    if (active !== null) lenis?.stop()
    else lenis?.start()
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, close, step])

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`relative min-h-[44px] rounded-full px-5 py-2.5 text-[14px] font-bold transition-colors ${tag === t ? 'text-white' : 'text-plum hover:bg-white'}`}
          >
            {tag === t && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-plum" transition={{ duration: 0.5, ease }} />}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.ul layout className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          <AnimatePresence mode="popLayout">
            {shown.map((it, i) => (
              <motion.li
                layout
                key={it.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group relative block w-full overflow-hidden bg-mist-100 ${shapes[i % shapes.length]}`}
                  style={{ aspectRatio: `${it.w} / ${it.h}` }}
                  aria-label={`Open photo: ${it.alt}`}
                >
                  <Image src={it.src} alt={it.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  {/* Always visible on touch screens; fades in on hover only where a mouse can hover */}
                  <span className="absolute bottom-4 left-4 rounded-full bg-oat/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-plum transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {it.tag}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>
        {active !== null && shown[active] && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-plum/95 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={shown[active].alt}
          >
            <motion.div
              key={shown[active].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease }}
              className="relative h-full max-h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={shown[active].src} alt={shown[active].alt} fill sizes="100vw" className="rounded-[24px] object-contain" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 w-[min(90vw,640px)] -translate-x-1/2 text-center text-[14px] text-oat/75">
              {shown[active].alt} <span className="text-oat/45">· {active + 1} / {shown.length}</span>
            </p>
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(d)
                }}
                aria-label={d < 0 ? 'Previous photo' : 'Next photo'}
                className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 ${d < 0 ? 'left-3' : 'right-3'}`}
              >
                {d < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
