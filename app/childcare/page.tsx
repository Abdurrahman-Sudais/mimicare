import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Heading from '@/components/motion/Heading'
import { Reveal } from '@/components/motion/Reveal'
import VisitPanel from '@/components/VisitPanel'
import Fill from '@/components/Fill'
import { Arch } from '@/components/Logo'
import { isSet, offers, site, values } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Childcare',
  description: `Home-based childcare from an Ofsted-registered childminder${isSet(site.area) ? ` in ${site.area}` : ''}: after-school care, school pick-ups and holiday cover${site.ages.includes('[') ? '' : ` for children aged ${site.ages}`}. Book a visit.`,
}

const panel = ['bg-clay-100', 'bg-mist-100', 'bg-butter-100']

export default function ChildcarePage() {
  return (
    <>
      <PageHero
        kicker="Childcare"
        tone="mist"
        title={['After school, ', { text: 'and all holiday.', accent: true }]}
        intro="Safe, friendly care in a real home until your child heads back to you: collected from school, fed, homework done and time to play."
      >
        <Reveal delay={0.4}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="sticker -rotate-2"><Arch className="h-3 w-3.5" /> Ages <Fill>{site.ages}</Fill></span>
            <span className="sticker rotate-2"><Fill>{site.hours}</Fill></span>
          </div>
        </Reveal>
        <Reveal delay={0.5}>
          <nav aria-label="Services" className="mt-8 flex flex-wrap justify-center gap-2">
            {offers.map((o) => (
              <a key={o.slug} href={`#${o.slug}`} className="flex min-h-[44px] items-center rounded-full bg-plum px-5 text-[14px] font-bold text-oat transition-colors hover:bg-plum-700">
                {o.title}
              </a>
            ))}
          </nav>
        </Reveal>
      </PageHero>

      <section className="container-site space-y-6 pb-24 sm:space-y-8 sm:pb-32">
        {offers.map((o, i) => (
          <article key={o.slug} id={o.slug} className={`scroll-mt-28 rounded-[40px] p-4 sm:p-6 ${panel[i % panel.length]}`}>
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-white">
                  <Image src={o.image} alt={o.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
              <div className="px-2 pb-4 sm:px-4 lg:py-6">
                <Reveal>
                  <span className="sticker -rotate-2 !py-1.5 text-[13px]">
                    <Fill>{o.age}</Fill>
                  </span>
                </Reveal>
                <Heading className="mt-5 text-[38px] leading-[1.04] sm:text-[52px]" parts={[o.title]} />
                <Reveal delay={0.1}>
                  <p className="mt-5 text-[18px] leading-relaxed text-plum-700">{o.summary}</p>
                  <div className="mt-7 rounded-[24px] bg-white p-6">
                    <p className="text-[14px] font-bold text-plum-500">What&apos;s included</p>
                    <ul className="mt-4 space-y-3">
                      {o.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-[16px] font-semibold">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-plum text-butter">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span><Fill>{pt}</Fill></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#enquire" className="btn-primary mt-7">
                    Ask about a place
                    <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
                  </Link>
                </Reveal>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="pb-24 sm:pb-32">
        <span className="scallop bg-plum" aria-hidden />
        <div className="bg-plum py-20 text-oat sm:py-28">
          <div className="container-site">
            <div className="mx-auto max-w-2xl text-center">
              <p className="kicker kicker-light">Every day</p>
              <Heading light className="mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['What you can ', { text: 'count on.', accent: true }]} />
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.07} tilt={i % 2 ? 4 : -4} className={`rounded-t-[999px] rounded-b-[28px] bg-oat px-7 pb-8 pt-16 text-center text-plum ${i % 2 ? 'lg:mt-10' : ''}`}>
                  <Arch className="mx-auto h-6 w-7" />
                  <h3 className="display mt-6 text-[24px] leading-[1.1]">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-plum-500">{v.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VisitPanel
        id="enquire"
        kicker="Places"
        title={['Come and ', { text: 'see for yourself.', accent: true }]}
        intro="Places are limited in a home setting, so it’s worth asking early. Tell me about your child and the days you need, and I’ll get back to you."
      />
    </>
  )
}
