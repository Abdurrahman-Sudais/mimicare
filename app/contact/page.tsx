import type { Metadata } from 'next'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { ComponentType } from 'react'
import Instagram from '@/components/InstagramIcon'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'
import Fill from '@/components/Fill'
import { Reveal } from '@/components/motion/Reveal'
import { emailHref, isSet, phoneHref, publicLocation, site, waMessages, whatsappWith } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name} to ask about a place or arrange a visit. Message on WhatsApp, call or send an enquiry.`,
}

type Row = { icon: ComponentType<{ className?: string }>; label: string; value: string; href?: string }

export default function ContactPage() {
  const rows: Row[] = [
    { icon: Phone, label: 'Phone & WhatsApp', value: site.phone, href: phoneHref },
    { icon: Mail, label: 'Email', value: site.email, href: emailHref },
    { icon: Clock, label: 'Hours', value: site.hours },
    {
      icon: MapPin,
      label: site.showFullAddress ? 'Address' : 'Where',
      value: publicLocation,
      href:
        site.showFullAddress && isSet(site.address.postcode)
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(publicLocation)}`
          : undefined,
    },
    ...(site.instagramHref ? [{ icon: Instagram, label: 'Instagram', value: site.instagram, href: site.instagramHref }] : []),
  ]

  return (
    <>
      <PageHero
        kicker="Contact"
        title={['Ask about a place, or ', { text: 'come and visit.', accent: true }]}
        intro="Whether you’re planning ahead or need care soon, I’d love to hear about your family. No question is too small."
      />

      <section className="container-site grid gap-12 pb-28 sm:pb-36 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <Reveal>
            <a
              href={whatsappWith(waMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-[28px] bg-plum p-7 text-oat"
            >
              <span>
                <span className="block text-[12px] font-bold uppercase tracking-[0.2em] text-oat/70">Quickest reply</span>
                <span className="display mt-2 block text-[30px] !text-oat">Chat on WhatsApp</span>
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-butter text-plum transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </Reveal>
          {rows.map((r, i) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-100 text-plum">
                  <r.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-bold uppercase tracking-[0.2em] text-plum-500">{r.label}</span>
                  <span className="mt-1 block break-words text-[17px] font-semibold">
                    <Fill>{r.value}</Fill>
                  </span>
                </span>
              </>
            )
            const cls = 'flex items-start gap-5 rounded-[24px] border border-line bg-white p-6'
            return (
              <Reveal key={r.label} delay={0.05 * (i + 1)}>
                {r.href ? (
                  <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} transition-colors hover:border-plum`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            )
          })}
          {!site.showFullAddress && (
            <p className="px-2 pt-2 text-[14px] leading-relaxed text-plum-500">The full address is shared when you book a visit.</p>
          )}
        </div>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="rounded-[36px] bg-oat-200 p-6 sm:p-10">
            <h2 className="display mb-8 text-[32px]">Send a message</h2>
            <EnquiryForm />
          </div>
        </Reveal>
      </section>
    </>
  )
}
