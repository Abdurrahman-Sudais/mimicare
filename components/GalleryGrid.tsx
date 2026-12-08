'use client'

import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ease } from './motion/Reveal'
import { getLenis } from './motion/SmoothScroll'

type Item = { src: string; alt: string; tag: string; w: number; h: number }

// Photos pinned up like prints: a white border, a caption, and a slight tilt.
const tilts = ['-rotate-[1.6deg]', 'rotate-[1.2deg]', '-rotate-[0.8deg]', 'rotate-[1.8deg]', 'rotate-[0.6deg]', '-rotate-[1.4deg]']
const pins = ['bg-clay', 'bg-butter', 'bg-mist-300']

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
      <div className="mb-12 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photos">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`relative min-h-[44px] rounded-full border px-5 py-2.5 text-[14px] font-bold transition-colors ${tag === t ? 'border-plum text-oat' : 'border-plum/10 bg-white text-plum hover:border-plum/30'}`}
          >
            {tag === t && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-plum" transition={{ duration: 0.5, ease }} />}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.ul layout className="columns-1 gap-8 sm:columns-2 lg:columns-3 [&>li]:mb-8">
          <AnimatePresence mode="popLayout">
            {shown.map((it, i) => (
              <motion.li
                layout
                key={it.src}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 170, damping: 20 }}
                className="break-inside-avoid px-1 pt-3"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group relative block w-full rounded-[10px] bg-white p-3 pb-0 text-left shadow-[0_18px_40px_-24px_rgba(43,27,46,0.55)] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:rotate-0 hover:scale-[1.02] focus-visible:rotate-0 ${tilts[i % tilts.length]}`}
                  aria-label={`Open photo: ${it.alt}`}
                >
                  <span className={`absolute -top-2.5 left-1/2 z-10 h-5 w-5 -translate-x-1/2 rounded-full ring-4 ring-white/70 ${pins[i % pins.length]}`} aria-hidden />
                  <span className="relative block w-full overflow-hidden rounded-[4px] bg-mist-100" style={{ aspectRatio: `${it.w} / ${it.h}` }}>
                    <Image src={it.src} alt={it.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  </span>
                  <span className="flex items-center justify-between px-1 py-3.5">
                    <span className="font-display text-[18px] font-semibold tracking-[-0.02em]">{it.tag}</span>
                    <span className="text-[12px] font-bold text-plum-500">View</span>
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
            className="fixed inset-0 z-[60] flex items-center justify-center bg-oat/95 p-4 backdrop-blur-md sm:p-10"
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
              <Image src={shown[active].src} alt={shown[active].alt} fill sizes="100vw" className="object-contain drop-shadow-[0_24px_40px_rgba(43,27,46,0.25)]" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 w-[min(90vw,640px)] -translate-x-1/2 text-center text-[14px] text-plum-700">
              {shown[active].alt} <span className="text-plum-500">· {active + 1} / {shown.length}</span>
            </p>
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-plum text-oat hover:bg-plum-700">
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
                className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-plum text-oat hover:bg-plum-700 ${d < 0 ? 'left-3' : 'right-3'}`}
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
