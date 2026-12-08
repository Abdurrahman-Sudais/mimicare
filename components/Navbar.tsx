'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowRight, Mail, Phone, X } from 'lucide-react'
import { Logo, Arch } from './Logo'
import Fill from './Fill'
import WhatsAppIcon from './WhatsAppIcon'
import { emailHref, nav, phoneHref, site, waMessages, whatsappWith } from '@/lib/site'
import { pop } from './motion/Reveal'
import { getLenis } from './motion/SmoothScroll'

const allLinks = [{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }]

export default function Navbar() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      {/* A floating pill, not a full-width bar */}
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-16 max-w-[1080px] items-center justify-between rounded-full border pl-5 pr-2 transition-all duration-500 sm:h-[68px] sm:pl-7 ${
            scrolled
              ? 'border-plum/10 bg-white/90 shadow-[0_14px_40px_-22px_rgba(43,27,46,0.45)] backdrop-blur-xl'
              : 'border-transparent bg-white/0'
          }`}
        >
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo className="text-[23px] sm:text-[25px]" />
          </Link>

          <ul className="hidden items-center gap-1 rounded-full bg-oat-200/70 p-1 lg:flex">
            {nav.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href} className="relative">
                  {active && (
                    <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white shadow-sm" transition={pop} />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className="relative flex min-h-[40px] items-center rounded-full px-5 text-[15px] font-semibold text-plum transition-colors hover:text-clay-700"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn-primary hidden !min-h-[50px] !pl-5 text-[14px] sm:inline-flex">
              Book a visit
              <span className="btn-icon !h-9 !w-9">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-12 items-center gap-2 rounded-full bg-oat-200 px-4 text-[14px] font-bold lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className="flex flex-col gap-[5px]" aria-hidden>
                <span className="block h-[2px] w-5 rounded bg-plum" />
                <span className="block h-[2px] w-3 rounded bg-plum" />
              </span>
              Menu
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile: a sheet that rises from the bottom, with an arched top */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-plum/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-x-0 bottom-0 z-[61] max-h-[92svh] overflow-y-auto rounded-t-[48px] bg-oat px-6 pb-8 pt-4 lg:hidden"
              initial={reduce ? { opacity: 0 } : { y: '100%' }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              data-lenis-prevent
            >
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-plum/15" aria-hidden />
              <div className="flex items-center justify-between">
                <Logo className="text-[22px]" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-6 grid grid-cols-2 gap-3">
                {allLinks.map((item, i) => {
                  const active = isActive(item.href)
                  return (
                    <motion.li
                      key={item.href}
                      className={i === 0 ? 'col-span-2' : ''}
                      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ ...pop, delay: 0.08 + i * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[76px] items-end justify-between rounded-t-[999px] rounded-b-[22px] px-5 pb-4 pt-8 font-display text-[24px] font-semibold tracking-[-0.02em] ${
                          active ? 'bg-plum text-oat' : ['bg-clay-100', 'bg-mist-100', 'bg-butter-100', 'bg-oat-200', 'bg-white'][i % 5]
                        } ${i === 0 ? '!rounded-[22px] !pt-5' : ''}`}
                      >
                        {item.label}
                        <Arch className="mb-2 h-3 w-3.5" color={active ? '#F3D27A' : '#D7745A'} />
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-6 space-y-2 rounded-[22px] bg-white p-5 text-[15px]">
                <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="flex min-h-[44px] items-center gap-3 font-bold">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
                {phoneHref ? (
                  <a href={phoneHref} className="flex min-h-[44px] items-center gap-3">
                    <Phone className="h-4 w-4 text-clay-700" /> {site.phone}
                  </a>
                ) : (
                  <p className="flex min-h-[44px] items-center gap-3"><Phone className="h-4 w-4 text-clay-700" /> <Fill>{site.phone}</Fill></p>
                )}
                {emailHref ? (
                  <a href={emailHref} className="flex min-h-[44px] items-center gap-3 break-all">
                    <Mail className="h-4 w-4 shrink-0 text-clay-700" /> {site.email}
                  </a>
                ) : (
                  <p className="flex min-h-[44px] items-center gap-3"><Mail className="h-4 w-4 text-clay-700" /> <Fill>{site.email}</Fill></p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
