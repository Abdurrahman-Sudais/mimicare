import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import Instagram from '@/components/InstagramIcon'
import WhatsAppIcon from './WhatsAppIcon'
import { Mark } from './Logo'
import Fill from './Fill'
import { emailHref, nav, phoneHref, publicLocation, site, waMessages, whatsappWith } from '@/lib/site'

export default function Footer() {
  const links = [{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }]
  return (
    <footer className="relative mt-10">
      {/* rooftops */}
      <span className="scallop bg-oat-200" aria-hidden />
      <div className="bg-oat-200 pb-28 sm:pb-10">
        <div className="container-site pt-14 sm:pt-20">
          {/* Contact strip */}
          <div className="grid gap-6 rounded-[36px] bg-white p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[40px]">
                Looking for after-school care? <span className="text-clay-700">Let&apos;s chat.</span>
              </p>
              <p className="mt-3 max-w-md text-[16px] leading-relaxed text-plum-500">
                Ask about spaces, book a visit, or just say hello. I&apos;ll reply as soon as I can.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-butter">
                <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
                <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
              </a>
              <Link href="/contact" className="btn-ghost">
                Send an enquiry
                <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[14px] font-bold text-plum-500">Pages</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-[40px] items-center rounded-full border border-plum/10 bg-oat px-4 text-[15px] font-semibold transition-colors hover:bg-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-[14px] font-bold text-plum-500">Get in touch</h3>
              <ul className="mt-4 grid gap-4 text-[15px] sm:grid-cols-2">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay-700" />
                  <span><Fill>{publicLocation}</Fill></span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-clay-700" />
                  {phoneHref ? <a href={phoneHref} className="link-underline">{site.phone}</a> : <span><Fill>{site.phone}</Fill></span>}
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-clay-700" />
                  {emailHref ? <a href={emailHref} className="link-underline break-all">{site.email}</a> : <span><Fill>{site.email}</Fill></span>}
                </li>
                {site.instagramHref && (
                  <li className="flex gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-clay-700" />
                    <a href={site.instagramHref} target="_blank" rel="noreferrer" className="link-underline">{site.instagram}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Oversized wordmark */}
          <div className="mt-16 flex items-end gap-[2vw] border-t border-plum/10 pt-10" aria-hidden>
            <Mark className="h-[10vw] w-auto shrink-0 sm:h-[9vw] lg:h-[118px]" />
            <span className="font-display text-[17vw] font-semibold leading-[0.72] tracking-[-0.06em] text-plum sm:text-[15vw] lg:text-[196px]">
              mimi <span className="text-clay">care</span>
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-[13px] text-plum-500 sm:flex-row sm:justify-between">
            <p>Ofsted-registered childminder · <Fill>{site.ofsted}</Fill></p>
            <p>© {new Date().getFullYear()} {site.name}</p>
          </div>
          {site.company && (
            <p className="mt-4 text-[12px] leading-relaxed text-plum-500">
              {site.company.name} is a company registered in England &amp; Wales, company no. {site.company.number}. Registered office:{' '}
              {site.company.registeredOffice}.
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
