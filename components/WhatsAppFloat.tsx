'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { waMessages, whatsappWith } from '@/lib/site'
import WhatsAppIcon from './WhatsAppIcon'

const BOB = { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const }

/**
 * Floating WhatsApp button. At rest it is just the icon, large and easy to tap.
 * "Chat with us" slides out only on desktop hover or keyboard focus (Tailwind's
 * hoverOnlyWhenSupported keeps it closed on touch). It gently bobs, and stays
 * still when the visitor prefers reduced motion.
 */
export default function WhatsAppFloat() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="fixed bottom-4 right-4 z-40 sm:bottom-7 sm:right-7"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: reduce ? 0 : 1.6, type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* Ground shadow: shrinks and fades as the button floats up */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 left-8 h-2.5 w-12 rounded-full bg-plum/25 blur-[5px] sm:left-9"
        style={{ x: '-50%' }}
        animate={reduce ? undefined : { scaleX: [1, 0.7, 1], opacity: [0.55, 0.25, 0.55] }}
        transition={BOB}
      />

      <motion.div animate={reduce ? undefined : { y: [0, -9, 0] }} transition={BOB}>
        {!reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-16 w-16 rounded-full bg-clay sm:h-[72px] sm:w-[72px]"
            animate={{ scale: [1, 1.45], opacity: [0.35, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', repeatDelay: 1.2 }}
          />
        )}

        <motion.a
          href={whatsappWith(waMessages.general)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex h-16 min-w-16 items-center overflow-hidden rounded-full bg-plum px-[18px] text-white ring-2 ring-oat/30 shadow-[0_16px_34px_-12px_rgba(43,27,46,0.6)] sm:h-[72px] sm:min-w-[72px] sm:px-[21px]"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
        >
          <WhatsAppIcon className="h-7 w-7 shrink-0 sm:h-[30px] sm:w-[30px]" />
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-[16px] font-bold opacity-0 transition-all duration-500 ease-out group-hover:ml-3 group-hover:max-w-[160px] group-hover:pr-1 group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-[160px] group-focus-visible:pr-1 group-focus-visible:opacity-100">
            Chat with us
          </span>
        </motion.a>
      </motion.div>
    </motion.div>
  )
}
