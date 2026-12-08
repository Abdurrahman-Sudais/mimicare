import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import EnquiryForm from '@/components/EnquiryForm'
import Fill from '@/components/Fill'
import { Arch } from '@/components/Logo'
import { isSet, offers, site, values } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Childcare',
  description: `Home-based childcare from an Ofsted-registered childminder${isSet(site.area) ? ` in ${site.area}` : ''}: after-school care, school pick-ups and holiday cover${site.ages.includes('[') ? '' : ` for children aged ${site.ages}`}. Book a visit.`,
}

const masks = ['rounded-t-[999px] rounded-b-[32px]', 'rounded-[32px]', 'rounded-t-[999px] rounded-b-[32px]']

export default function ChildcarePage() {
  return (
    <>
      <PageHero
        kicker="Childcare"
        title={['After school, ', { text: 'and all holiday.', accent: true }]}
        intro="Safe, friendly care in a real home before your child heads back to you: collected from school, fed, homework done and time to play."
      >
        <Reveal delay={0.55}>
          <p className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-white px-5 py-3 text-[15px] font-semibold">
            <Arch className="h-3 w-3.5" /> Ages <Fill>{site.ages}</Fill>
            <span className="text-plum-500/60">·</span>
            <span className="font-medium text-plum-500">
              <Fill>{site.hours}</Fill>
            </span>
          </p>
        </Reveal>
      </PageHero>

      <section className="container-site space-y-24 pb-28 sm:space-y-36 sm:pb-36">
        {offers.map((o, i) => (
          <article key={o.slug} id={o.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-12">
            <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className={`relative aspect-[4/3.4] overflow-hidden ${masks[i % masks.length]} bg-mist-100`}>
                <Image src={o.image} alt={o.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:col-start-1' : 'lg:col-start-8'}`}>
              <Reveal>
                <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-clay-700">
                  <span className="font-display text-[15px] normal-case tracking-normal text-plum-500">0{i + 1}</span>
                  <Fill>{o.age}</Fill>
                </p>
              </Reveal>
              <SplitHeading className="display mt-4 text-[42px] leading-[1.02] sm:text-[58px]" parts={[o.title]} />
              <Reveal delay={0.1}>
                <p className="mt-6 text-[18px] leading-relaxed text-plum-500">{o.summary}</p>
                <ul className="mt-8 space-y-3">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[16px] font-semibold">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-clay-100">
                        <Arch className="h-2.5 w-3" />
                      </span>
                      <span>
                        <Fill>{pt}</Fill>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="#enquire" className="mt-10 inline-flex items-center gap-2 font-bold">
                  <span className="link-underline">Ask about a place</span> <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-plum text-oat">
        <div className="container-site py-28 sm:py-36">
          <p className="kicker kicker-light">Every day</p>
          <SplitHeading className="display mt-6 max-w-3xl text-[40px] leading-[1.02] !text-oat sm:text-[60px]" parts={['What you can ', { text: 'count on.', accent: true }]} />
          <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title} className="rounded-[28px] bg-white/[0.06] p-8 ring-1 ring-white/10">
                <Arch className="h-5 w-6" />
                <h3 className="mt-10 font-display text-[24px] font-semibold tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-oat/75">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="enquire" className="container-site scroll-mt-24 py-28 sm:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Places</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Come and ', { text: 'see for yourself.', accent: true }]} />
            <Reveal>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-plum-500">
                Places are limited in a home setting, so it&apos;s worth asking early. Tell me about your child and the days you need, and I&apos;ll get back to you.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
