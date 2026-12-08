'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Logo, Mark } from './Logo'
import Fill from './Fill'
import { emailHref, nav, phoneHref, site } from '@/lib/site'
import { ease } from './motion/Reveal'
import { getLenis } from './motion/SmoothScroll'

const allLinks = [{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }]

export default function Navbar() {
  const pathname = usePathname()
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

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-500 ${
            scrolled && !open ? 'border-b border-line/70 bg-oat/95 backdrop-blur-xl' : 'border-b border-transparent'
          }`}
        >
          <nav className="container-site flex h-20 items-center justify-between" aria-label="Main">
            <Link href="/" aria-label={`${site.name} home`} className="relative z-10">
              <Logo reversed={open} className="text-[24px] sm:text-[26px]" />
            </Link>

            <ul className="hidden items-center gap-9 lg:flex">
              {nav.map((item) => {
                const active = pathname.startsWith(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className="group relative flex items-center gap-2 text-[15px] font-semibold text-plum"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-clay transition-transform duration-300 ${
                          active ? 'scale-100' : 'scale-0 group-hover:scale-100'
                        }`}
                      />
                      <span className="link-underline">{item.label}</span>
                    </Link>
                  </li>
                )
              })}
              <li>
                <Link href="/contact" className="btn-primary !min-h-0 !px-6 !py-3 text-[14px]">
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-6 rounded transition-all duration-500 ${
                    open ? 'translate-y-[5px] rotate-45 bg-oat' : 'bg-plum'
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded transition-all duration-500 ${
                    open ? 'w-6 -translate-y-[5px] -rotate-45 bg-oat' : 'w-4 bg-plum'
                  }`}
                />
              </span>
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 overflow-hidden bg-plum lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)' }}
            exit={{ clipPath: 'circle(0% at 92% 40px)' }}
            transition={{ duration: 0.75, ease }}
          >
            <Mark tone="reversed" className="pointer-events-none absolute -bottom-10 -right-16 h-[300px] w-auto opacity-[0.07]" />
            <div className="container-site flex h-full flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {allLinks.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className="display flex items-baseline gap-4 py-1 text-[44px] leading-[1.15] !text-oat"
                    >
                      <span className="w-6 font-sans text-xs font-bold tracking-widest text-clay">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="space-y-1 text-[15px] text-oat/75"
              >
                {phoneHref ? (
                  <a href={phoneHref} className="block py-1 text-oat">
                    {site.phone}
                  </a>
                ) : (
                  <p className="py-1"><Fill>{site.phone}</Fill></p>
                )}
                {emailHref ? (
                  <a href={emailHref} className="block py-1">
                    {site.email}
                  </a>
                ) : (
                  <p className="py-1"><Fill>{site.email}</Fill></p>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
