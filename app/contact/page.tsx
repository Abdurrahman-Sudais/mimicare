import type { Metadata } from 'next'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { ComponentType } from 'react'
import Instagram from '@/components/InstagramIcon'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'
import Fill from '@/components/Fill'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { Reveal } from '@/components/motion/Reveal'
import { emailHref, isSet, phoneHref, publicLocation, site, waMessages, whatsappWith } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name} to ask about a place or arrange a visit. Message on WhatsApp, call or send an enquiry.`,
}

type Tile = { icon: ComponentType<{ className?: string }>; label: string; value: string; href?: string; tint: string }

const steps = [
  { title: 'Send a message', text: 'WhatsApp, a call or the form here. Tell me about your child and the days you need.' },
  { title: 'I’ll get back to you', text: 'I’ll let you know about spaces and answer any questions.' },
  { title: 'Come and visit', text: 'See the setting, meet me properly and take your time deciding.' },
]

export default function ContactPage() {
  const tiles: Tile[] = [
    { icon: Phone, label: 'Phone', value: site.phone, href: phoneHref, tint: 'bg-clay-100' },
    { icon: Mail, label: 'Email', value: site.email, href: emailHref, tint: 'bg-mist-100' },
    { icon: Clock, label: 'Hours', value: site.hours, tint: 'bg-butter-100' },
    {
      icon: MapPin,
      label: site.showFullAddress ? 'Address' : 'Where',
      value: publicLocation,
      href:
        site.showFullAddress && isSet(site.address.postcode)
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(publicLocation)}`
          : undefined,
      tint: 'bg-white',
    },
    ...(site.instagramHref ? [{ icon: Instagram, label: 'Instagram', value: site.instagram, href: site.instagramHref, tint: 'bg-clay-100' }] : []),
  ]

  return (
    <>
      <PageHero
        kicker="Contact"
        tone="butter"
        title={['Ask about a place, or ', { text: 'come and visit.', accent: true }]}
        intro="Whether you’re planning ahead or need care soon, I’d love to hear about your family. No question is too small."
      >
        <Reveal delay={0.4}>
          <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-primary mt-9">
            <WhatsAppIcon className="h-[18px] w-[18px]" /> Chat on WhatsApp
            <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
          </a>
        </Reveal>
      </PageHero>

      {/* Contact details as a row of small doors */}
      <section className="container-site pb-20">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {tiles.map((t, i) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-plum text-butter">
                  <t.icon className="h-5 w-5" />
                </span>
                <span className="mt-5 block text-[13px] font-bold text-plum-500">{t.label}</span>
                <span className="mt-1 block text-[14px] font-semibold [overflow-wrap:anywhere] sm:text-[17px]">
                  <Fill>{t.label === 'Email' ? t.value.replace('@', '@​') : t.value}</Fill>
                </span>
              </>
            )
            const cls = `flex h-full flex-col items-center rounded-t-[999px] rounded-b-[24px] px-4 pb-7 pt-12 text-center ${t.tint}`
            return (
              <Reveal as="li" key={t.label} delay={i * 0.06} tilt={i % 2 ? 3 : -3}>
                {t.href ? (
                  <a href={t.href} target={t.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} transition-transform duration-500 hover:-translate-y-1.5`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            )
          })}
        </ul>
        {!site.showFullAddress && (
          <p className="mt-5 text-center text-[14px] text-plum-500">The full address is shared when you book a visit.</p>
        )}
      </section>

      <section className="container-site grid gap-10 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display text-[34px] leading-[1.05] sm:text-[44px]">What happens next</h2>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="flex gap-4 rounded-[24px] bg-white p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-butter font-display text-[17px] font-semibold">{i + 1}</span>
                <span>
                  <span className="block font-display text-[20px] font-semibold tracking-[-0.02em]">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-plum-500">{s.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <div className="rounded-t-[56px] rounded-b-[36px] bg-clay-100 p-5 sm:p-10">
            <h2 className="display mb-8 text-[32px]">Send a message</h2>
            <div className="rounded-[28px] bg-white p-5 sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
