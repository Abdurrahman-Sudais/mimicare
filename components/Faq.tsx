'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { ease } from './motion/Reveal'
import Fill from './Fill'

const tints = ['bg-clay-100', 'bg-mist-100', 'bg-butter-100']

/** Questions as cards in a two-column grid; each opens in place. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ul className="grid items-start gap-4 md:grid-cols-2">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q} className={`rounded-[28px] transition-colors duration-500 ${isOpen ? tints[i % tints.length] : 'bg-white'}`}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start gap-4 p-6 text-left sm:p-7"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum font-display text-[14px] font-semibold text-oat">
                {i + 1}
              </span>
              <span className="flex-1 font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] sm:text-[22px]">{f.q}</span>
              <ChevronDown className={`mt-1.5 h-5 w-5 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-7 pl-[4.5rem] text-[16px] leading-relaxed text-plum-700 sm:px-7 sm:pl-[4.75rem]">
                    <Fill>{f.a}</Fill>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
