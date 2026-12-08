import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Instagram from '@/components/InstagramIcon'
import { Logo, Mark } from './Logo'
import Fill from './Fill'
import { emailHref, nav, phoneHref, publicLocation, site, waMessages, whatsappWith } from '@/lib/site'

export default function Footer() {
  const links = [{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }]
  return (
    <footer className="relative overflow-hidden bg-plum text-oat">
      <Mark tone="reversed" className="pointer-events-none absolute -right-20 -top-6 h-[420px] w-auto opacity-[0.05]" />

      <div className="container-site relative pb-28 pt-24 sm:pb-12">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker kicker-light">Let&apos;s talk</p>
            <h2 className="display mt-6 max-w-xl text-[44px] leading-[1.02] !text-oat sm:text-[64px]">
              Every child deserves to feel <span className="text-clay">at home.</span>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-butter">
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/contact" className="btn border border-oat/25 text-oat hover:bg-oat hover:text-plum">
                Send an enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-oat/50">Explore</h3>
              <ul className="mt-5 space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-[16px] text-oat/85 hover:text-oat">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-oat/50">Get in touch</h3>
              <ul className="mt-5 space-y-4 text-[15px] text-oat/85">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  <span>
                    <Fill>{publicLocation}</Fill>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  {phoneHref ? (
                    <a href={phoneHref} className="link-underline">
                      {site.phone}
                    </a>
                  ) : (
                    <span>
                      <Fill>{site.phone}</Fill>
                    </span>
                  )}
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  {emailHref ? (
                    <a href={emailHref} className="link-underline break-all">
                      {site.email}
                    </a>
                  ) : (
                    <span>
                      <Fill>{site.email}</Fill>
                    </span>
                  )}
                </li>
                {site.instagramHref && (
                  <li className="flex gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                    <a href={site.instagramHref} target="_blank" rel="noreferrer" className="link-underline">
                      {site.instagram}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-oat/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo reversed className="text-[24px]" />
          <p className="text-[13px] text-oat/55">
            Ofsted-registered childminder · <Fill>{site.ofsted}</Fill> · © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        {site.company && (
          <p className="mt-6 text-[12px] leading-relaxed text-oat/45">
            {site.company.name} is a company registered in England &amp; Wales, company no. {site.company.number}. Registered office:{' '}
            {site.company.registeredOffice}.
          </p>
        )}
      </div>
    </footer>
  )
}
